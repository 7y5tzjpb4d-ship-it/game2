import { DC } from "./constants";

// Nexus: this mod's replacement for Reality (placeholder name).
// It unlocks at the same point as Reality (the Nexus study plus 1e4000 EP),
// and Nexus Point gain uses the same formula as Reality Machines, without the
// pre-Reality EP softcap; Nexus Upgrades can multiply it.
export const Nexus = {
  get pointCap() { return DC.E1000; },

  get isAvailable() {
    return isRealityAvailable();
  },

  get baseGainedPoints() {
    const log10FinalEP = player.records.thisReality.maxEP.plus(gainedEternityPoints()).log10();
    let gain = DC.E3.pow(log10FinalEP / 4000 - 1);
    // Same as Reality Machines: increase base gain if it is below 10
    if (gain.gte(1) && gain.lt(10)) gain = new Decimal(27 / 4000 * log10FinalEP - 26);
    return gain.floor();
  },

  get gainedPoints() {
    return this.baseGainedPoints.times(NexusUpgrade.npMult.effectValue).floor().clampMax(this.pointCap);
  },

  // EP required to have a total gain of the given amount (inverse of gainedPoints)
  epRequiredFor(points) {
    const amount = Decimal.divide(points, NexusUpgrade.npMult.effectValue).ceil();
    if (amount.lte(1)) return DC.E4000;
    if (amount.lte(10)) return Decimal.pow10(4000 / 27 * (amount.toNumber() + 26));
    return Decimal.pow10(4000 * (amount.log10() / 3 + 1));
  },

  request() {
    if (!this.isAvailable) return;
    if (GameEnd.creditsEverClosed) return;
    this.reset();
  },

  reset() {
    if (!this.isAvailable) return;
    EventHub.dispatch(GAME_EVENT.NEXUS_RESET_BEFORE);
    const gained = this.gainedPoints;
    const realTime = player.records.thisReality.realTime;
    Currency.nexusPoints.add(gained);
    player.nexus.count++;
    player.nexus.bestRealTime = Math.min(player.nexus.bestRealTime, realTime);
    // Reuse Reality's reset of everything up to and including Eternity, without giving any Reality
    // rewards. Achievements are kept; Nexus Milestones keep more (see finishProcessReality).
    finishProcessReality({
      reset: true,
      glyphUndo: false,
      restoreCelestialState: false,
      keepAchievements: true,
    });
    this.applyStartingBonuses();
  },

  // Called right after a Nexus reset
  applyStartingBonuses() {
    if (NexusMilestone.startEternities.isReached) Currency.eternities.bumpTo(1000);
    if (NexusUpgrade.headStart.isBought) Currency.eternityPoints.bumpTo(NexusUpgrade.headStart.effectValue);
  },
};

class NexusMilestoneState {
  constructor(config) {
    this.config = config;
  }

  get id() { return this.config.id; }

  get isReached() {
    return player.nexus.count >= this.config.nexuses;
  }
}

const nexusMilestoneConfigs = [
  {
    id: "startBroken",
    nexuses: 1,
    reward: "Start every Nexus with 100 Eternities, Infinity broken, all Normal Challenges completed, " +
      "Replicanti unlocked and all pre-Eternity autobuyers at their fastest",
  },
  {
    id: "keepEternityUpgrades",
    nexuses: 2,
    reward: "Keep your Eternity Upgrades (except the Eternity Point multiplier) on Nexus",
  },
  {
    id: "keepEternityChallenges",
    nexuses: 3,
    reward: "Keep your Eternity Challenge completions on Nexus",
  },
  {
    id: "keepTimeStudies",
    nexuses: 5,
    reward: "Keep your Time Theorems, Time Studies and Dilation Studies on Nexus",
  },
  {
    id: "keepDilationUpgrades",
    nexuses: 7,
    reward: "Keep your Dilation Upgrades on Nexus",
  },
  {
    id: "keepTachyonParticles",
    nexuses: 10,
    reward: "Keep your Tachyon Particles on Nexus",
  },
  {
    id: "startEternities",
    nexuses: 15,
    reward: "Start every Nexus with 1000 Eternities",
  },
];

export const NexusMilestone = nexusMilestoneConfigs.mapToObject(c => c.id, c => new NexusMilestoneState(c));
NexusMilestone.all = Object.values(NexusMilestone);

// Rewarded by the fastest Nexus in real time
class NexusSpeedMilestoneState {
  constructor(config) {
    this.config = config;
  }

  get id() { return this.config.id; }

  get isReached() {
    return player.nexus.bestRealTime <= this.config.time;
  }
}

const nexusSpeedMilestoneConfigs = [
  {
    id: "eternityModes",
    time: 24 * 3600 * 1000,
    reward: "Unlock more Eternity Autobuyer options",
  },
  {
    id: "tdAutobuyers",
    time: 6 * 3600 * 1000,
    reward: "Unlock Time Dimension Autobuyers",
  },
  {
    id: "ttAutobuyer",
    time: 2 * 3600 * 1000,
    reward: "Unlock the Time Theorem Autobuyer (buys one of each Time Theorem at a time)",
  },
  {
    id: "dilationAutobuyers",
    time: 30 * 60 * 1000,
    reward: "Unlock autobuyers for the repeatable Dilation Upgrades",
  },
];

export const NexusSpeedMilestone = nexusSpeedMilestoneConfigs.mapToObject(
  c => c.id, c => new NexusSpeedMilestoneState(c));
NexusSpeedMilestone.all = Object.values(NexusSpeedMilestone);

// Nexus Upgrades, bought with Nexus Points. Repeatable ones have a level; one-time ones have a level of 0 or 1.
function scaledCost(base, growth) {
  return level => (level <= 10
    ? base * growth ** level
    : base * growth ** 10 * 10 ** (level - 10));
}

class NexusUpgradeState {
  constructor(config) {
    this.config = config;
  }

  get id() { return this.config.id; }

  get group() { return this.config.group; }

  get isRepeatable() { return this.config.group !== "single"; }

  get maxLevel() {
    if (this.config.group === "single") return 1;
    return this.config.maxLevel ?? Infinity;
  }

  get isUnlocked() {
    return this.config.isUnlocked === undefined || this.config.isUnlocked();
  }

  get level() {
    return player.nexus.upgrades[this.id] ?? 0;
  }

  set level(value) {
    player.nexus.upgrades[this.id] = value;
  }

  get isBought() {
    return this.level > 0;
  }

  get isMaxed() {
    return this.level >= this.maxLevel;
  }

  get cost() {
    return this.config.cost(this.level);
  }

  get isAffordable() {
    return this.isUnlocked && !this.isMaxed && Currency.nexusPoints.gte(this.cost);
  }

  get effectValue() {
    return this.config.effect(this.level);
  }

  purchase() {
    if (!this.isAffordable) return false;
    Currency.nexusPoints.subtract(this.cost);
    this.level++;
    // Head Start also applies right away, so buying it after a Nexus helps the current run too
    if (this.id === "headStart") Currency.eternityPoints.bumpTo(this.effectValue);
    GameCache.timeDimensionCommonMultiplier.invalidate();
    GameCache.infinityDimensionCommonMultiplier.invalidate();
    GameCache.antimatterDimensionFinalMultipliers.invalidate();
    GameCache.totalIPMult.invalidate();
    return true;
  }
}

const powUnlock = () => player.nexus.count >= 5;

const nexusUpgradeConfigs = [
  {
    id: "epMult",
    name: "Eternal Echo",
    group: "repeat",
    description: () => `Multiply Eternity Point gain by ${formatX(5)}`,
    effect: level => Decimal.pow(5, level),
    formatEffect: value => formatX(value, 2),
    cost: scaledCost(1, 3),
  },
  {
    id: "ipMult",
    name: "Infinite Reservoir",
    group: "repeat",
    description: () => `Multiply Infinity Point gain by ${formatX(1e10)}`,
    effect: level => Decimal.pow(1e10, level),
    formatEffect: value => formatX(value, 2),
    cost: scaledCost(1, 3),
  },
  {
    id: "idMult",
    name: "Boundless Lattice",
    group: "repeat",
    description: () => `Multiply all Infinity Dimensions by ${formatX(1e10)}`,
    effect: level => Decimal.pow(1e10, level),
    formatEffect: value => formatX(value, 2),
    cost: scaledCost(1, 3),
  },
  {
    id: "tdMult",
    name: "Temporal Anchor",
    group: "repeat",
    description: () => `Multiply all Time Dimensions by ${formatX(100)}`,
    effect: level => Decimal.pow(100, level),
    formatEffect: value => formatX(value, 2),
    cost: scaledCost(1, 3),
  },
  {
    id: "dtMult",
    name: "Dilated Current",
    group: "repeat",
    description: () => `Multiply Dilated Time gain by ${formatX(3)}`,
    effect: level => Decimal.pow(3, level),
    formatEffect: value => formatX(value, 2),
    cost: scaledCost(2, 3),
  },
  {
    id: "eternityMult",
    name: "Eternal Cascade",
    group: "repeat",
    description: () => `Multiply Eternities gained by ${formatX(3)}`,
    effect: level => Decimal.pow(3, level),
    formatEffect: value => formatX(value, 2),
    cost: scaledCost(2, 3),
  },
  {
    id: "tpMult",
    name: "Tachyon Lens",
    group: "repeat",
    description: () => `Multiply Tachyon Particle gain by ${formatX(2)}`,
    effect: level => Decimal.pow(2, level),
    formatEffect: value => formatX(value, 2),
    cost: scaledCost(4, 3),
  },
  {
    id: "headStart",
    name: "Head Start",
    group: "repeat",
    description: () => `Start every Nexus with Eternity Points (${formatX(1e15)} per level,
      from ${format(1e15)}); also applies on purchase`,
    effect: level => Decimal.pow(1e15, level),
    formatEffect: value => format(value, 2),
    cost: scaledCost(2, 3),
  },
  {
    id: "adPow",
    name: "Antimatter Resonance",
    group: "repeat",
    resonance: true,
    maxLevel: 100,
    isUnlocked: powUnlock,
    lockedText: () => `Unlocked after ${formatInt(5)} Nexuses`,
    description: () => `Raise Antimatter Dimension multipliers to a power (+${format(0.005, 3, 3)} per level)`,
    effect: level => 1 + 0.005 * level,
    formatEffect: value => formatPow(value, 3, 3),
    cost: scaledCost(5, 5),
  },
  {
    id: "idPow",
    name: "Infinite Resonance",
    group: "repeat",
    resonance: true,
    maxLevel: 100,
    isUnlocked: powUnlock,
    lockedText: () => `Unlocked after ${formatInt(5)} Nexuses`,
    description: () => `Raise Infinity Dimension multipliers to a power (+${format(0.005, 3, 3)} per level)`,
    effect: level => 1 + 0.005 * level,
    formatEffect: value => formatPow(value, 3, 3),
    cost: scaledCost(5, 5),
  },
  {
    id: "tdPow",
    name: "Temporal Resonance",
    group: "repeat",
    resonance: true,
    maxLevel: 100,
    isUnlocked: powUnlock,
    lockedText: () => `Unlocked after ${formatInt(5)} Nexuses`,
    description: () => `Raise Time Dimension multipliers to a power (+${format(0.005, 3, 3)} per level)`,
    effect: level => 1 + 0.005 * level,
    formatEffect: value => formatPow(value, 3, 3),
    cost: scaledCost(8, 5),
  },
  {
    id: "replicantiSpeed",
    name: "Replicant Surge",
    group: "single",
    description: () => `Replicanti grow ${formatX(3)} faster`,
    effect: level => (level > 0 ? 3 : 1),
    cost: () => 3,
  },
  {
    id: "ttCost",
    name: "Theorem Forge",
    group: "single",
    // Worth about +2 TT from antimatter, +3 from IP and +20 from EP (the first few become almost free)
    description: () => `Divide Time Theorem costs: Antimatter by ${formatPostBreak(Decimal.pow10(40000))},
      IP by ${formatPostBreak(Decimal.pow10(300))}, EP by ${format(1e6)}`,
    effect: level => {
      const l = Math.min(level, 1);
      return {
        am: Decimal.pow10(40000 * l),
        ip: Decimal.pow10(300 * l),
        ep: Decimal.pow10(6 * l),
      };
    },
    cost: () => 5,
  },
  {
    id: "npMult",
    name: "Nexus Resonance",
    group: "single",
    description: () => `Multiply Nexus Point gain by ${formatX(2)}`,
    effect: level => (level > 0 ? 2 : 1),
    cost: () => 6,
  },
];

export const NexusUpgrade = nexusUpgradeConfigs.mapToObject(c => c.id, c => new NexusUpgradeState(c));
NexusUpgrade.all = Object.values(NexusUpgrade);

// Theorem Forge used to be repeatable (each level n cost 2 * 3^(n-1) NP); it is now a one-time upgrade.
// Refund the NP spent on levels beyond the first.
EventHub.logic.on(GAME_EVENT.GAME_LOAD, () => {
  const level = player.nexus.upgrades.ttCost ?? 0;
  if (level <= 1) return;
  let refund = 0;
  for (let l = 1; l < level; l++) refund += 2 * 3 ** l;
  Currency.nexusPoints.add(refund);
  player.nexus.upgrades.ttCost = 1;
});
