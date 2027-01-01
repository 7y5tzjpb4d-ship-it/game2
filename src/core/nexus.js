import { DC } from "./constants";

// Nexus: this mod's replacement for Reality (placeholder name).
// It unlocks at the same point as Reality (the Nexus study plus 1e4000 EP),
// and Nexus Point gain uses the same formula as Reality Machines, without the
// pre-Reality EP softcap.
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
    if (gain.gte(1)) gain = gain.times(this.pointMultiplier);
    return gain.floor();
  },

  // Multiplier on Nexus Points from Flux and Deep Studies
  get pointMultiplier() {
    return DeepStudies.npMultiplier.times(FluxDimensions.npMultiplier).times(NexusTrials.npMultiplier);
  },

  get gainedPoints() {
    return this.baseGainedPoints.clampMax(this.pointCap);
  },

  // EP required to have a total gain of the given amount (inverse of gainedPoints)
  epRequiredFor(points) {
    const amount = new Decimal(points).div(this.pointMultiplier).ceil();
    if (amount.lte(1)) return DC.E4000;
    if (amount.lte(10)) return Decimal.pow10(4000 / 27 * (amount.toNumber() + 26));
    return Decimal.pow10(4000 * (amount.log10() / 3 + 1));
  },

  request() {
    if (GameEnd.creditsEverClosed) return;
    // In a Trial, the Nexus button only completes it
    if (NexusTrials.isRunning) {
      NexusTrials.complete();
      return;
    }
    if (!this.isAvailable) return;
    this.reset();
  },

  // Force: reset even without the EP for a Nexus (starting a Trial); no Nexus Points or Nexus count then
  reset(force = false) {
    if (!this.isAvailable && !force) return;
    EventHub.dispatch(GAME_EVENT.NEXUS_RESET_BEFORE);
    if (this.isAvailable) {
      const gained = this.gainedPoints;
      const realTime = player.records.thisReality.realTime;
      Currency.nexusPoints.add(gained);
      Aspects.addEnergy(gained);
      player.nexus.count++;
      player.nexus.bestRealTime = Math.min(player.nexus.bestRealTime, realTime);
      player.records.recentNexuses.pop();
      player.records.recentNexuses.unshift([player.records.thisReality.time, realTime, gained, 1, ""]);
    }
    // Reuse Reality's reset of everything up to and including Eternity, without giving any Reality
    // rewards. Achievements are kept; Nexus Milestones keep more (see finishProcessReality).
    finishProcessReality({
      reset: true,
      glyphUndo: false,
      restoreCelestialState: false,
      keepAchievements: true,
    });
    DeepStudies.onNexus();
    this.applyStartingBonuses();
  },

  // Called right after a Nexus reset
  applyStartingBonuses() {
    if (NexusMilestone.startEternities.isReached) Currency.eternities.bumpTo(1000);
  },

  // Offline progress. A Nexus run needs a few hundred ticks of autobuyer prestiges, and offline ticks are long (an
  // hour over 1000 ticks is 3.6 seconds each), so simulated runs would gain almost nothing. Instead, while the Nexus
  // autobuyer is on, the Nexus autobuyer is paused during the simulation and every simulated tick gives Nexus Points,
  // Nexuses and Aspect Energy at the average real-time rate of the recorded recent Nexuses.
  offline: null,
  // Fraction of a Nexus carried over between offline gains, so that many short ones still add up
  offlineNexusFraction: 0,

  // Nexus Points per real-time ms and real-time ms per Nexus over the recorded recent Nexuses, or null if none
  get recentRate() {
    const runs = player.records.recentNexuses.filter(r => r[1] > 0 && r[1] < Number.MAX_VALUE &&
      new Decimal(r[2]).gt(0));
    if (runs.length === 0) return null;
    const time = runs.reduce((total, r) => total + r[1], 0);
    const points = runs.reduce((total, r) => total.plus(r[2]), DC.D0);
    return { pointsPerMs: points.div(time), msPerNexus: time / runs.length };
  },

  startOfflineGain() {
    this.offline = null;
    const auto = Autobuyer.nexus;
    // In a Trial the run itself is simulated: there is no Nexus to average over
    if (NexusTrials.isRunning) return;
    if (!auto.isUnlocked || !auto.isActive || !player.auto.autobuyersOn) return;
    const rate = this.recentRate;
    if (rate === null) return;
    this.offline = rate;
  },

  tickOfflineGain(realMs) {
    if (this.offline === null || realMs <= 0) return;
    const gained = this.offline.pointsPerMs.times(realMs);
    Currency.nexusPoints.add(gained);
    Aspects.addEnergy(gained);
    this.offlineNexusFraction += realMs / this.offline.msPerNexus;
    const nexuses = Math.floor(this.offlineNexusFraction);
    player.nexus.count += nexuses;
    this.offlineNexusFraction -= nexuses;
  },

  endOfflineGain() {
    this.offline = null;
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
    reward: "Start every Nexus with 100 Eternities, Infinity broken, all (Break) Infinity Upgrades, " +
      "all Normal Challenges completed, " +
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
    id: "epMultAutobuyer",
    time: 12 * 3600 * 1000,
    reward: "Unlock the autobuyer for the Eternity Point multiplier (x5) upgrade",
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
  {
    id: "fasterAutobuyers",
    time: 10 * 60 * 1000,
    reward: "Infinity Dimension, Time Dimension, Replicanti Upgrade and Dilation Upgrade autobuyers work 3 times as fast",
    autobuyerSpeed: 3,
  },
  {
    id: "maxAutobuyers",
    time: 5 * 60 * 1000,
    reward: "Maximize automation: those autobuyers work at their fastest (192 times as fast in total) " +
      "and the Time Theorem Autobuyer buys max",
    autobuyerSpeed: 64,
  },
  {
    id: "autoNexus",
    time: 60 * 1000,
    reward: "Unlock the Nexus Autobuyer",
  },
];

export const NexusSpeedMilestone = nexusSpeedMilestoneConfigs.mapToObject(
  c => c.id, c => new NexusSpeedMilestoneState(c));
NexusSpeedMilestone.all = Object.values(NexusSpeedMilestone);
// How many times as fast the ID, TD, Replicanti Upgrade and Dilation Upgrade autobuyers work (up to x192 = 3 x 64)
Object.defineProperty(NexusSpeedMilestone, "autobuyerSpeed", {
  get: () => NexusSpeedMilestone.all
    .filter(m => m.isReached)
    .reduce((speed, m) => speed * (m.config.autobuyerSpeed ?? 1), 1)
});

// Nexus Upgrades, bought with Nexus Points. Each has a level and can be bought any number of times.
function scaledCost(base, growth) {
  return level => (level <= 10
    ? base * growth ** level
    : base * growth ** 10 * 10 ** (level - 10));
}

// Total NP spent on the first `levels` levels of an upgrade priced with scaledCost(base, growth)
function scaledCostSum(base, growth, levels) {
  const cost = scaledCost(base, growth);
  let total = 0;
  for (let l = 0; l < levels; l++) total += cost(l);
  return total;
}

// After level 50, each purchase multiplies the cost by 10^1.2, and that step's exponent grows by 5% per level up to
// level 64, then by 10% per level (x10^1.2 at level 51, x10^1.9 at level 60, x10^3.6 at level 70, x10^9.4 at
// level 80). Each level of every upgrade raises the EP exponent by about 2.5%, so the NP gain from one more level
// grows with the level too: a step that only grows by a fixed amount is caught up with sooner or later, and then
// NP runs away (seen in the sims past NP 1e61). A geometric step outgrows it. Tried in the sims:
// - a geometric exponent (x1.04 per level): jumps by x10^1.8 right at level 51 and stalled progress for days;
// - 5% growth throughout: the gain from one more level kept up with the step around levels 64-78, and NP ran from
//   1e66 to 1e111 in a day and a half;
// - 7% growth throughout: progress crawled at under one order of magnitude a day around levels 57-58.
const NEXUS_UPGRADE_STEEP_LEVEL = 50;
const NEXUS_UPGRADE_FIRST_STEP = 1.2;
const NEXUS_UPGRADE_STEP_RATIO = 1.05;
const NEXUS_UPGRADE_LATE_LEVEL = 64;
const NEXUS_UPGRADE_LATE_STEP_RATIO = 1.1;

// The cost exponent past level 50, as a sum of the steps
function nexusUpgradeSteepExponent(over) {
  let exponent = 0;
  let step = NEXUS_UPGRADE_FIRST_STEP;
  for (let k = 1; k <= over; k++) {
    exponent += step;
    if (exponent >= 308) break;
    step *= NEXUS_UPGRADE_STEEP_LEVEL + k < NEXUS_UPGRADE_LATE_LEVEL
      ? NEXUS_UPGRADE_STEP_RATIO
      : NEXUS_UPGRADE_LATE_STEP_RATIO;
  }
  return exponent;
}

function nexusUpgradeCost(base, growth) {
  const cost = scaledCost(base, growth);
  const steepStart = Math.log10(cost(NEXUS_UPGRADE_STEEP_LEVEL));
  return level => {
    const over = level - NEXUS_UPGRADE_STEEP_LEVEL;
    if (over <= 0) return cost(level);
    const exponent = steepStart + nexusUpgradeSteepExponent(over);
    return exponent >= 308 ? Number.MAX_VALUE : 10 ** exponent;
  };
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
    return this.config.cost(this.level) / DeepStudies.nexusUpgradeCostDivisor;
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
    GameCache.timeDimensionCommonMultiplier.invalidate();
    GameCache.infinityDimensionCommonMultiplier.invalidate();
    GameCache.antimatterDimensionFinalMultipliers.invalidate();
    GameCache.totalIPMult.invalidate();
    GameCache.glyphEffects.invalidate();
    return true;
  }
}


// Each level of a Nexus Upgrade counts as one more equipped Glyph of its type, with every effect of that type.
// The Glyph is fixed: level 1 and Common (strength 1), the weakest Glyph there is,
// and each of its effects only gives half of its boost (see halveGlyphEffect).
const NEXUS_GLYPH_LEVEL = 1;
const NEXUS_GLYPH_STRENGTH = 1;

// How each effect stacks, to know what "half the boost" means for it
const NEXUS_GLYPH_STACKING = {
  powerpow: "power", powerbuy10: "power", infinitypow: "power", replicationpow: "power", timepow: "power",
  dilationpow: "power",
  infinityrate: "add", dilationTTgen: "add",
  replicationdtgain: "dtgain",
};

// Half the boost: half the added power or amount, the square root of a multiplier
function halveGlyphEffect(effectKey, value) {
  switch (NEXUS_GLYPH_STACKING[effectKey]) {
    case "power": return 1 + (value - 1) / 2;
    case "add": return value / 2;
    // Stacks as a multiplier relative to 0.0001
    case "dtgain": return 0.0001 * Math.sqrt(value / 0.0001);
    default: return value instanceof Decimal ? value.sqrt() : Math.sqrt(value);
  }
}

const nexusUpgradeConfigs = [
  {
    id: "power",
    name: "Power",
    glyphEffects: ["powerpow", "powermult", "powerdimboost", "powerbuy10"],
    cost: nexusUpgradeCost(1, 3),
  },
  {
    id: "infinity",
    name: "Infinity",
    glyphEffects: ["infinitypow", "infinityrate", "infinityIP", "infinityinfmult"],
    cost: nexusUpgradeCost(1, 3),
  },
  {
    id: "replication",
    name: "Replicanti",
    glyphEffects: ["replicationspeed", "replicationpow", "replicationdtgain"],
    cost: nexusUpgradeCost(1, 3),
  },
  {
    id: "time",
    name: "Eternity",
    glyphEffects: ["timepow", "timespeed", "timeetermult", "timeEP"],
    cost: nexusUpgradeCost(1, 3),
  },
  {
    id: "dilation",
    name: "Dilation",
    glyphEffects: ["dilationDT", "dilationgalaxyThreshold", "dilationTTgen", "dilationpow"],
    cost: nexusUpgradeCost(1, 3),
  },
].map(config => ({ ...config, group: "repeat", effect: level => level }));

export const NexusUpgrade = nexusUpgradeConfigs.mapToObject(c => c.id, c => new NexusUpgradeState(c));
NexusUpgrade.all = Object.values(NexusUpgrade);
Object.defineProperty(NexusUpgrade, "anyBought", { get: () => NexusUpgrade.all.some(u => u.isBought) });

// What one level adds to the given Glyph effect
// (The Dimension Boost multiplier would be exactly x1 at level 1, so it is a fixed x1.2 per level instead)
NexusUpgrade.glyphEffectPerLevel = effectKey => (effectKey === "powerdimboost"
  ? 1.2
  : halveGlyphEffect(effectKey, GlyphEffects[effectKey].effect(NEXUS_GLYPH_LEVEL, NEXUS_GLYPH_STRENGTH)));

// Values to add to the equipped Glyphs' values of an effect: one per level of the upgrade that has it
NexusUpgrade.glyphEffectValues = effectKey => {
  const upgrade = NexusUpgrade.all.find(u => u.config.glyphEffects.includes(effectKey));
  if (upgrade === undefined || upgrade.level === 0) return [];
  return Array(upgrade.level).fill(NexusUpgrade.glyphEffectPerLevel(effectKey));
};

// Glyph effect text: what one level adds (perLevel) or the total from all levels
NexusUpgrade.glyphEffectText = (effectKey, perLevel) => {
  const effect = GlyphEffects[effectKey];
  const desc = perLevel ? effect.singleDesc : (effect.totalDesc ?? effect.singleDesc);
  const text = typeof desc === "function" ? desc() : desc;
  const value = perLevel ? NexusUpgrade.glyphEffectPerLevel(effectKey) : getAdjustedGlyphEffect(effectKey);
  const formatValue = perLevel ? (effect.formatSingleEffect ?? effect.formatEffect) : effect.formatEffect;
  return text.replace("{value}", formatValue(value)).replace(/\s+/gu, " ");
};

// The old Nexus Upgrades were replaced: refund the NP spent on them ([base cost, cost growth] of each)
EventHub.logic.on(GAME_EVENT.GAME_LOAD, () => {
  const removed = {
    epMult: [1, 3], ipMult: [1, 3], idMult: [1, 3], tdMult: [1, 3], dtMult: [1, 3], eternityMult: [2, 3],
    tpMult: [1, 3], adPow: [6, 4], idPow: [20, 4], tdPow: [30, 4], replicantiSpeed: [3, 3], npMult: [6, 3],
    headStart: [2, 3], ttCost: [5, 3],
  };
  for (const [id, [base, growth]] of Object.entries(removed)) {
    const level = player.nexus.upgrades[id] ?? 0;
    if (level > 0) Currency.nexusPoints.add(scaledCostSum(base, growth, level));
    delete player.nexus.upgrades[id];
  }
  GameCache.glyphEffects.invalidate();
});
