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
class NexusUpgradeState {
  constructor(config) {
    this.config = config;
  }

  get id() { return this.config.id; }

  get isRepeatable() { return this.config.repeatable === true; }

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
    return !this.isRepeatable && this.isBought;
  }

  get cost() {
    return this.config.cost(this.level);
  }

  get isAffordable() {
    return !this.isMaxed && Currency.nexusPoints.gte(this.cost);
  }

  get effectValue() {
    return this.config.effect(this.level);
  }

  purchase() {
    if (!this.isAffordable) return false;
    Currency.nexusPoints.subtract(this.cost);
    this.level++;
    GameCache.timeDimensionCommonMultiplier.invalidate();
    return true;
  }
}

const nexusUpgradeConfigs = [
  {
    id: "epMult",
    name: "Eternal Echo",
    repeatable: true,
    description: () => `Multiply Eternity Point gain by ${formatX(5)}`,
    effect: level => Decimal.pow(5, level),
    formatEffect: value => formatX(value, 2),
    cost: level => 3 ** level,
  },
  {
    id: "tdMult",
    name: "Temporal Anchor",
    repeatable: true,
    description: () => `Multiply all Time Dimensions by ${formatX(100)}`,
    effect: level => Decimal.pow(100, level),
    formatEffect: value => formatX(value, 2),
    cost: level => 3 ** level,
  },
  {
    id: "dtMult",
    name: "Dilated Current",
    repeatable: true,
    description: () => `Multiply Dilated Time gain by ${formatX(3)}`,
    effect: level => Decimal.pow(3, level),
    formatEffect: value => formatX(value, 2),
    cost: level => 2 * 3 ** level,
  },
  {
    id: "headStart",
    name: "Head Start",
    description: () => `Start every Nexus with ${format(1e15)} Eternity Points`,
    effect: () => DC.E15,
    cost: () => 2,
  },
  {
    id: "replicantiSpeed",
    name: "Replicant Surge",
    description: () => `Replicanti grow ${formatX(3)} faster`,
    effect: level => (level > 0 ? 3 : 1),
    cost: () => 3,
  },
  {
    id: "tpMult",
    name: "Tachyon Lens",
    description: () => `Multiply Tachyon Particle gain by ${formatX(2)}`,
    effect: level => (level > 0 ? 2 : 1),
    cost: () => 4,
  },
  {
    id: "npMult",
    name: "Nexus Resonance",
    description: () => `Multiply Nexus Point gain by ${formatX(2)}`,
    effect: level => (level > 0 ? 2 : 1),
    cost: () => 6,
  },
];

export const NexusUpgrade = nexusUpgradeConfigs.mapToObject(c => c.id, c => new NexusUpgradeState(c));
NexusUpgrade.all = Object.values(NexusUpgrade);
