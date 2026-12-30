import { DC } from "./constants";

// Aspects and Bonds (the part of the Nexus mod after Flux Dimensions).
// Unlocked by buying the Aspect Core with Nexus Points once Flux is high enough. From then on every Nexus also
// gives Aspect Energy equal to the Nexus Points gained, split between the three Aspects (Matter, Time, Space) by
// weights the player sets. Energy is never spent. Each pair of Aspects forms a Bond, which produces its own
// currency every second from the Energy of its two Aspects; Bond currencies buy repeatable Bond Upgrades.
// Energy, Bond currencies and upgrade levels are kept on Nexus.

export const ASPECT_CONFIG = {
  coreCost: new Decimal(5e17),
  fluxRequirement: DC.E90,
  // Bond production per second: (Energy1 * Energy2)^bondPow / bondDivisor
  bondPow: 0.25,
  bondDivisor: 3e8,
  // Each upgrade level multiplies its cost by this
  costMult: 3,
  // From this level on, each level multiplies the cost by costMultPastSoftcap instead. Each level is worth more as
  // the numbers it multiplies grow, so without this the NP → Energy → Bond → NP loop eventually speeds itself up
  // (it did right after a jump in levels around Lv27, in the Deep Studies tests)
  costSoftcapLevel: 25,
  costMultPastSoftcap: 10,
  maxWeight: 10,
  presetCount: 3,
  // Upgrade strengths per level. The powers are small because they act on huge numbers: a power on Dimension
  // multipliers or Eternity Points raises Nexus Point gain, and so Aspect Energy and Bond production, again
  dimPowPerLevel: 0.0005,
  epPowPerLevel: 0.0005,
  replicantiPerLevel: 1.5,
  ttPerLevel: 2,
  fdPerLevel: 10,
  dtPerLevel: 2,
  fluxExponentPerLevel: 0.1,
};
const C = ASPECT_CONFIG;

export const ASPECT_NAMES = ["Matter", "Time", "Space"];

// Each Bond joins two Aspects (indices into ASPECT_NAMES)
const BOND_CONFIGS = [
  { id: 0, key: "momentum", name: "Momentum", aspects: [0, 1] },
  { id: 1, key: "continuum", name: "Continuum", aspects: [1, 2] },
  { id: 2, key: "gravity", name: "Gravity", aspects: [2, 0] },
];

const BOND_UPGRADE_CONFIGS = [
  {
    id: 0, bond: 0, key: "kineticAntimatter", name: "Kinetic Antimatter", baseCost: 100,
    effect: level => 1 + C.dimPowPerLevel * level,
    description: () => `Antimatter Dimension multipliers ${formatPow(1 + C.dimPowPerLevel, 0, 4)} per level`,
    formatEffect: value => `Antimatter Dimension multipliers ${formatPow(value, 0, 4)}`,
  },
  {
    id: 1, bond: 0, key: "kineticInfinity", name: "Kinetic Infinity", baseCost: 150,
    effect: level => 1 + C.dimPowPerLevel * level,
    description: () => `Infinity Dimension multipliers ${formatPow(1 + C.dimPowPerLevel, 0, 4)} per level`,
    formatEffect: value => `Infinity Dimension multipliers ${formatPow(value, 0, 4)}`,
  },
  {
    id: 2, bond: 0, key: "kineticTime", name: "Kinetic Time", baseCost: 300,
    effect: level => 1 + C.dimPowPerLevel * level,
    description: () => `Time Dimension multipliers ${formatPow(1 + C.dimPowPerLevel, 0, 4)} per level`,
    formatEffect: value => `Time Dimension multipliers ${formatPow(value, 0, 4)}`,
  },
  {
    id: 3, bond: 1, key: "replicatedSpace", name: "Replicated Space", baseCost: 100,
    effect: level => Decimal.pow(C.replicantiPerLevel, level),
    description: () => `Replication speed ${formatX(C.replicantiPerLevel, 0, 1)} per level`,
    formatEffect: value => `Replication speed ${formatX(value, 2, 2)}`,
  },
  {
    id: 4, bond: 1, key: "theoremLattice", name: "Theorem Lattice", baseCost: 150,
    effect: level => Math.pow(C.ttPerLevel, level),
    description: () => `Time Theorem generation ${formatX(C.ttPerLevel, 0, 1)} per level`,
    formatEffect: value => `Time Theorem generation ${formatX(value, 2)}`,
  },
  {
    id: 5, bond: 1, key: "eternalEcho", name: "Eternal Echo", baseCost: 300,
    effect: level => 1 + C.epPowPerLevel * level,
    description: () => `Eternity Point gain ${formatPow(1 + C.epPowPerLevel, 0, 4)} per level`,
    formatEffect: value => `Eternity Point gain ${formatPow(value, 0, 4)}`,
  },
  {
    id: 6, bond: 2, key: "heavyFlux", name: "Heavy Flux", baseCost: 100,
    effect: level => Decimal.pow(C.fdPerLevel, level),
    description: () => `Flux Dimension multipliers ${formatX(C.fdPerLevel, 0, 1)} per level`,
    formatEffect: value => `Flux Dimension multipliers ${formatX(value, 2)}`,
  },
  {
    id: 7, bond: 2, key: "timeWell", name: "Time Well", baseCost: 150,
    effect: level => Decimal.pow(C.dtPerLevel, level),
    description: () => `Dilated Time gain ${formatX(C.dtPerLevel, 0, 1)} per level`,
    formatEffect: value => `Dilated Time gain ${formatX(value, 2)}`,
  },
  {
    id: 8, bond: 2, key: "eventHorizon", name: "Event Horizon", baseCost: 300,
    effect: level => C.fluxExponentPerLevel * level,
    description: () => `The exponent of Flux's effect on Dilated Time
      +${format(C.fluxExponentPerLevel, 2, 2)} per level`,
    formatEffect: value => `Flux effect on Dilated Time: (1 + log10(Flux))^${format(
      FLUX_CONFIG.dtLogPow + value, 2, 2)}`,
  },
];

class BondUpgradeState {
  constructor(config) {
    this.config = config;
  }

  get id() { return this.config.id; }

  get name() { return this.config.name; }

  get bond() { return Bond(this.config.bond); }

  get level() {
    return player.nexus.aspects.upgrades[this.id];
  }

  get cost() {
    const level = this.level;
    const past = Math.max(level - C.costSoftcapLevel, 0);
    return Decimal.pow(C.costMult, level - past).times(Decimal.pow(C.costMultPastSoftcap, past))
      .times(this.config.baseCost).div(DeepStudies.bondCostDivisor);
  }

  get isAffordable() {
    return Aspects.isUnlocked && this.bond.currency.gte(this.cost);
  }

  // Value at the current level (the neutral value while Aspects are locked)
  get effectValue() {
    return this.config.effect(Aspects.isUnlocked ? this.level : 0);
  }

  purchase() {
    if (!this.isAffordable) return false;
    this.bond.currency = this.bond.currency.minus(this.cost);
    player.nexus.aspects.upgrades[this.id]++;
    return true;
  }
}

class BondState {
  constructor(config) {
    this.config = config;
  }

  get id() { return this.config.id; }

  get name() { return this.config.name; }

  get aspectNames() {
    return this.config.aspects.map(a => ASPECT_NAMES[a]);
  }

  get currency() {
    return player.nexus.aspects.bonds[this.id];
  }

  set currency(value) {
    player.nexus.aspects.bonds[this.id] = value;
  }

  get productionPerSecond() {
    if (!Aspects.isUnlocked) return DC.D0;
    const [a, b] = this.config.aspects.map(i => Aspects.energy(i));
    if (a.eq(0) || b.eq(0)) return DC.D0;
    return a.times(b).pow(ASPECT_CONFIG.bondPow).div(ASPECT_CONFIG.bondDivisor).times(DeepStudies.bondMultiplier).times(NexusTrials.bondMultiplier);
  }

  get upgrades() {
    return BondUpgrade.all.filter(u => u.config.bond === this.id);
  }

  get isAutobuyerOn() {
    return player.nexus.aspects.auto[this.id];
  }

  set isAutobuyerOn(value) {
    player.nexus.aspects.auto[this.id] = value;
  }

  // Buys the cheapest upgrade of this Bond until none is affordable
  buyMax() {
    for (let i = 0; i < 1000; i++) {
      const cheapest = this.upgrades.reduce((x, y) => (y.cost.lt(x.cost) ? y : x));
      if (!cheapest.purchase()) break;
    }
  }
}

const bondUpgrades = BOND_UPGRADE_CONFIGS.map(c => new BondUpgradeState(c));
export const BondUpgrade = id => bondUpgrades[id];
BondUpgrade.all = bondUpgrades;
for (const upgrade of bondUpgrades) BondUpgrade[upgrade.config.key] = upgrade;

const bonds = BOND_CONFIGS.map(c => new BondState(c));
export const Bond = id => bonds[id];
Bond.all = bonds;

export const Aspects = {
  get isUnlocked() {
    return player.nexus.aspects.unlocked;
  },

  get coreCost() {
    return ASPECT_CONFIG.coreCost;
  },

  get fluxRequirement() {
    return ASPECT_CONFIG.fluxRequirement;
  },

  get meetsFluxRequirement() {
    return FluxDimensions.isUnlocked && FluxDimensions.flux.gte(ASPECT_CONFIG.fluxRequirement);
  },

  get canBuyCore() {
    return !this.isUnlocked && this.meetsFluxRequirement && Currency.nexusPoints.gte(ASPECT_CONFIG.coreCost);
  },

  buyCore() {
    if (!this.canBuyCore) return;
    Currency.nexusPoints.subtract(ASPECT_CONFIG.coreCost);
    player.nexus.aspects.unlocked = true;
    EventHub.dispatch(GAME_EVENT.ASPECT_CORE_BOUGHT);
  },

  energy(index) {
    return player.nexus.aspects.energy[index];
  },

  get totalEnergy() {
    return player.nexus.aspects.energy.reduce((x, y) => x.plus(y), DC.D0);
  },

  weight(index) {
    return player.nexus.aspects.weights[index];
  },

  setWeight(index, value) {
    player.nexus.aspects.weights[index] = Math.clamp(Math.round(value), 0, ASPECT_CONFIG.maxWeight);
  },

  get totalWeight() {
    return player.nexus.aspects.weights.reduce((x, y) => x + y, 0);
  },

  // Fraction of each Nexus's Energy that goes to the given Aspect
  share(index) {
    const total = this.totalWeight;
    return total === 0 ? 0 : this.weight(index) / total;
  },

  // Called with the Nexus Points gained on every Nexus
  addEnergy(gained) {
    if (!this.isUnlocked || this.totalWeight === 0) return;
    const amount = gained.times(DeepStudies.energyMultiplier);
    for (let i = 0; i < 3; i++) {
      const share = this.share(i);
      if (share > 0) player.nexus.aspects.energy[i] = this.energy(i).plus(amount.times(share));
    }
  },

  savePreset(index) {
    player.nexus.aspects.presets[index] = [...player.nexus.aspects.weights];
  },

  loadPreset(index) {
    player.nexus.aspects.weights = [...player.nexus.aspects.presets[index]];
  },

  get totalUpgradeLevels() {
    return player.nexus.aspects.upgrades.reduce((x, y) => x + y, 0);
  },

  get isAutobuyerUnlocked() {
    return Achievement(174).isUnlocked;
  },

  tick(diff) {
    if (!this.isUnlocked) return;
    const seconds = diff / 1000;
    for (const bond of Bond.all) {
      bond.currency = bond.currency.plus(bond.productionPerSecond.times(seconds));
    }
    if (this.isAutobuyerUnlocked && player.auto.autobuyersOn) {
      for (const bond of Bond.all) {
        if (bond.isAutobuyerOn) bond.buyMax();
      }
    }
  },
};

// Older saves may carry row 17 achievements from the original game; all of them need the Aspect Core now
EventHub.logic.on(GAME_EVENT.GAME_LOAD, () => {
  if (Aspects.isUnlocked || player.achievementBits[16] === 0) return;
  player.achievementBits[16] = 0;
  Achievements._power.invalidate();
});
