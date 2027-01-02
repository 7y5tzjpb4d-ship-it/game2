import { DC } from "./constants";

// Deep Studies (the part of the Nexus mod after Aspects and Bonds).
// Unlocked by buying the Depth Core with Nexus Points once Bond Upgrades total enough levels. They are a small study
// tree under the Time Study tree, bought with Time Theorems. How many can be held at once is limited by Depth, which
// is bought with Nexus Points and never lost. Studies, Depth and the respec setting are kept on Nexus; respecing
// refunds the Time Theorems on the next Nexus. The Depth Core also lifts three purchase caps of the original game
// (Infinity Dimensions, the IP multiplier and the Tachyon Galaxy threshold upgrade), at a steeper cost past the cap.

export const DEEP_CONFIG = {
  coreCost: new Decimal(5e21),
  coreBondLevels: 100,
  baseDepth: 3,
  // NP cost of each Depth purchase. Seven purchases give Depth 11, enough to hold every study; there are no more
  depthCosts: [2e21, 2e23, 2e26, 2e30, 2e33, 1e35, 1e36],
  // Time Theorem cost and Depth of each row of the tree
  tierCosts: [1e40, 1e42, 1e45, 1e50],
  tierDepth: [1, 1, 2, 3],
  matterDepthPow: 0.5,
  timeDepthTP: 3,
  spaceDepthBonds: 3,
  nexusDiscount: 10,
  dilatedFluxPow: 0.1,
  resonantEnergy: 3,
  nexusPathNP: 5,
  tachyonPathTP: 10,
  tachyonPathDT: 100,
  // Bond production past the Lv25 cost softcap of Bond Upgrades only adds log10(x) levels, so this is large
  aspectPathBonds: 300,
  // Abyss divides Bond Upgrade costs by this. A flat divisor, not a smaller cost step: making each level cheaper
  // relative to the last (×2.5 instead of ×3) made the NP → Energy → Bond → EP → NP loop run away
  abyssCostDivisor: 1000,
  // Achievement 184: this fraction of the EP an Eternity would give, every second
  passiveEPPercent: 0.01,
  // Past the original caps, each purchase multiplies the cost by the usual step raised to this power
  overCapCostPow: 2,
  // Which purchase caps the Depth Core lifts (switches for balance tests)
  liftIDCap: false,
  liftIPMultCap: true,
  liftTGCap: true,
  // Tachyon Galaxy threshold upgrade past its 38th purchase: the remaining 0.35 part shrinks by this each purchase,
  // down to the floor
  tgThresholdStep: 0.99,
  // Each purchase of the threshold upgrade past the 38th multiplies its cost by this (×100 before)
  tgOverCapIncrement: 1e5,
  tgThresholdFloor: 0.25,
};
const C = DEEP_CONFIG;

// Columns: 0 Matter, 1 Time, 2 Space. Tier 4 (Abyss) sits in the middle.
const DEEP_STUDY_CONFIGS = [
  {
    id: "M1", tier: 1, column: 0, name: "Matter Depth",
    description: () => `Nexus Point gain ×(log10 TT)^${format(C.matterDepthPow, 1, 1)}`,
    effect: () => Decimal.pow(Math.max(Currency.timeTheorems.value.max(1).log10(), 1), C.matterDepthPow),
    formatEffect: value => `Currently ${formatX(value, 2, 2)}`,
  },
  {
    id: "T1", tier: 1, column: 1, name: "Time Depth",
    description: () => `Tachyon Particle gain ${formatX(C.timeDepthTP)}`,
    effect: () => C.timeDepthTP,
  },
  {
    id: "S1", tier: 1, column: 2, name: "Space Depth",
    description: () => `Bond production ${formatX(C.spaceDepthBonds)}`,
    effect: () => C.spaceDepthBonds,
  },
  {
    id: "M2", tier: 2, column: 0, name: "Nexus Discount",
    description: () => `Nexus Upgrade costs /${formatInt(C.nexusDiscount)}`,
    effect: () => C.nexusDiscount,
  },
  {
    id: "T2", tier: 2, column: 1, name: "Dilated Flux",
    description: () => `Flux Dimension multipliers ×DT^${format(C.dilatedFluxPow, 1, 1)}`,
    effect: () => Currency.dilatedTime.value.max(1).pow(C.dilatedFluxPow),
    formatEffect: value => `Currently ${formatX(value, 2, 2)}`,
  },
  {
    id: "S2", tier: 2, column: 2, name: "Resonant Energy",
    description: () => `Aspect Energy gained on Nexus ${formatX(C.resonantEnergy)}`,
    effect: () => C.resonantEnergy,
  },
  {
    id: "M3", tier: 3, column: 0, name: "Nexus Path",
    description: () => `Nexus Point gain ${formatX(C.nexusPathNP)}`,
    effect: () => C.nexusPathNP,
  },
  {
    id: "T3", tier: 3, column: 1, name: "Tachyon Path",
    description: () => `Tachyon Particle gain ${formatX(C.tachyonPathTP)} and Dilated Time gain ${
      formatX(C.tachyonPathDT)}`,
    effect: () => C.tachyonPathTP,
  },
  {
    id: "S3", tier: 3, column: 2, name: "Aspect Path",
    description: () => `Bond production ${formatX(C.aspectPathBonds)}`,
    effect: () => C.aspectPathBonds,
  },
  {
    id: "Abyss", tier: 4, column: 1, name: "Abyss",
    description: () => `Bond Upgrade costs /${formatInt(C.abyssCostDivisor)}`,
    effect: () => C.abyssCostDivisor,
  },
];

class DeepStudyState {
  constructor(config) {
    this.config = config;
  }

  get id() { return this.config.id; }

  get name() { return this.config.name; }

  get tier() { return this.config.tier; }

  get cost() { return new Decimal(C.tierCosts[this.tier - 1]); }

  get depth() { return C.tierDepth[this.tier - 1]; }

  get isBought() {
    return DeepStudies.isUnlocked && player.nexus.deep.studies.includes(this.id);
  }

  // Whether the tree structure allows buying it (ignoring Time Theorems and Depth)
  get isReachable() {
    if (this.tier === 1) return true;
    if (this.tier === 4) return DeepStudy.all.some(s => s.tier === 3 && s.isBought);
    const above = DeepStudy.all.find(s => s.tier === this.tier - 1 && s.config.column === this.config.column);
    if (!above.isBought) return false;
    // Only one study of the third row at a time, more with the Shallow Waters reward (Nexus Trials)
    if (this.tier === 3) {
      return DeepStudy.all.filter(s => s.tier === 3 && s.isBought).length < NexusTrials.thirdRowLimit();
    }
    return true;
  }

  get hasDepthFor() {
    return DeepStudies.usedDepth + this.depth <= DeepStudies.maxDepth;
  }

  get canBeBought() {
    return DeepStudies.isUnlocked && !this.isBought && this.isReachable && this.hasDepthFor &&
      Currency.timeTheorems.gte(this.cost);
  }

  get effectValue() {
    const value = this.config.effect();
    // Shallow Waters reward (Nexus Trials)
    const power = NexusTrials.deepEffectPower;
    if (power === 1) return value;
    return value instanceof Decimal ? value.pow(power) : Math.pow(value, power);
  }

  // Shallow Waters (Nexus Trials) turns off the effects of held studies
  get isEffectActive() {
    return this.isBought && !NexusTrial.shallow.isRunning;
  }

  // The study's effect when active, otherwise the given neutral value
  effectOrDefault(value) {
    return this.isEffectActive ? this.effectValue : value;
  }

  purchase() {
    if (!this.canBeBought) return false;
    Currency.timeTheorems.subtract(this.cost);
    const deep = player.nexus.deep;
    deep.spentTT = deep.spentTT.plus(this.cost);
    deep.studies.push(this.id);
    if (this.tier === 3 && !deep.pathsTried.includes(this.id)) deep.pathsTried.push(this.id);
    EventHub.dispatch(GAME_EVENT.DEEP_STUDY_BOUGHT);
    return true;
  }
}

const deepStudies = DEEP_STUDY_CONFIGS.map(c => new DeepStudyState(c));
export const DeepStudy = id => deepStudies.find(s => s.id === id);
DeepStudy.all = deepStudies;
for (const study of deepStudies) DeepStudy[study.id] = study;

export const DeepStudies = {
  get isUnlocked() {
    return player.nexus.deep.unlocked;
  },

  get coreCost() {
    return C.coreCost;
  },

  get bondLevelRequirement() {
    return C.coreBondLevels;
  },

  get meetsBondRequirement() {
    return Aspects.isUnlocked && Aspects.totalUpgradeLevels >= C.coreBondLevels;
  },

  get canBuyCore() {
    return !this.isUnlocked && this.meetsBondRequirement && Currency.nexusPoints.gte(C.coreCost);
  },

  buyCore() {
    if (!this.canBuyCore) return;
    Currency.nexusPoints.subtract(C.coreCost);
    player.nexus.deep.unlocked = true;
    EventHub.dispatch(GAME_EVENT.DEPTH_CORE_BOUGHT);
  },

  get maxDepth() {
    return C.baseDepth + player.nexus.deep.depthBought + (Achievement(182).isUnlocked ? 1 : 0) +
      NexusTrials.shallowDepth();
  },

  get usedDepth() {
    return DeepStudy.all.filter(s => s.isBought).map(s => s.depth).sum();
  },

  get depthCost() {
    return new Decimal(C.depthCosts[Math.min(player.nexus.deep.depthBought, C.depthCosts.length - 1)]);
  },

  get isDepthMaxed() {
    return player.nexus.deep.depthBought >= C.depthCosts.length;
  },

  get canBuyDepth() {
    return this.isUnlocked && !this.isDepthMaxed && Currency.nexusPoints.gte(this.depthCost);
  },

  buyDepth() {
    if (!this.canBuyDepth) return false;
    Currency.nexusPoints.subtract(this.depthCost);
    player.nexus.deep.depthBought++;
    return true;
  },

  get boughtStudies() {
    return DeepStudy.all.filter(s => s.isBought);
  },

  get respec() {
    return player.nexus.deep.respec;
  },

  set respec(value) {
    player.nexus.deep.respec = value;
  },

  // Called on every Nexus: refund all studies if the respec is on
  onNexus() {
    if (!this.isUnlocked || !this.respec) return;
    const deep = player.nexus.deep;
    Currency.timeTheorems.add(deep.spentTT);
    deep.spentTT = DC.D0;
    deep.studies = [];
    deep.respec = false;
  },

  // Buys the given studies (ids), in tree order, as far as Time Theorems and Depth allow
  buyList(ids) {
    if (!this.isUnlocked) return;
    for (const study of DeepStudy.all) {
      if (ids.includes(study.id)) study.purchase();
    }
  },

  // Deep Studies in study strings and presets come after this marker, eg. "11,21|0 deep:M1,T1"
  STRING_MARKER: "deep:",

  // Splits a study string into its Time Study part and its list of Deep Study ids
  splitString(input) {
    const index = input.toLowerCase().indexOf(this.STRING_MARKER);
    if (index === -1) return { studies: input, deep: [] };
    const deepPart = input.slice(index + this.STRING_MARKER.length);
    const deep = deepPart.split(",").map(s => s.trim().toLowerCase())
      .map(s => DeepStudy.all.find(study => study.id.toLowerCase() === s)?.id)
      .filter(id => id !== undefined);
    return { studies: input.slice(0, index).trim(), deep };
  },

  joinString(studies, deep) {
    if (deep.length === 0) return studies;
    return `${studies} ${this.STRING_MARKER}${deep.join(",")}`.trim();
  },

  get currentIds() {
    return this.boughtStudies.map(s => s.id);
  },

  // ---- Effects ----
  get npMultiplier() {
    return DeepStudy.M1.effectOrDefault(DC.D1).times(DeepStudy.M3.effectOrDefault(1));
  },

  get tpMultiplier() {
    return DeepStudy.T1.effectOrDefault(1) * DeepStudy.T3.effectOrDefault(1);
  },

  get dtMultiplier() {
    return DeepStudy.T3.isEffectActive ? C.tachyonPathDT : 1;
  },

  get nexusUpgradeCostDivisor() {
    return DeepStudy.M2.effectOrDefault(1);
  },

  get fluxDimensionMultiplier() {
    return DeepStudy.T2.effectOrDefault(DC.D1);
  },

  get energyMultiplier() {
    return DeepStudy.S2.effectOrDefault(1);
  },

  get bondMultiplier() {
    return DeepStudy.S1.effectOrDefault(1) * DeepStudy.S3.effectOrDefault(1);
  },

  get bondCostDivisor() {
    return DeepStudy.Abyss.effectOrDefault(1);
  },

  // Achievement 184
  get passiveEPPerSecond() {
    if (!this.isUnlocked || !Achievement(184).isUnlocked) return DC.D0;
    return gainedEternityPoints().times(C.passiveEPPercent);
  },

  tick(realDiff) {
    const perSecond = this.passiveEPPerSecond;
    if (perSecond.lte(0)) return;
    // Passive EP does not raise the highest EP of this Nexus: the Eternity autobuyer's "X times highest" mode compares
    // against it, and would never trigger again if it followed the passive gain. The next Eternity updates it.
    const maxEP = player.records.thisReality.maxEP;
    Currency.eternityPoints.add(perSecond.times(getGameSpeedupFactor() * realDiff / 1000));
    player.records.thisReality.maxEP = maxEP;
  },

  // ---- Lifted caps (from the Depth Core on) ----
  get capsLifted() {
    return this.isUnlocked;
  },

  get idCapLifted() {
    return this.isUnlocked && C.liftIDCap;
  },

  get ipMultCapLifted() {
    return this.isUnlocked && C.liftIPMultCap;
  },

  get tgCapLifted() {
    return this.isUnlocked && C.liftTGCap;
  },

  // Factor on the 0.35 part of the Tachyon Galaxy threshold multiplier, after the given number of purchases of the
  // threshold upgrade
  tgBaseFactor(bought = player.dilation.rebuyables[2]) {
    if (bought <= 38) return 1;
    return Math.max(Math.pow(C.tgThresholdStep, bought - 38), C.tgThresholdFloor / 0.35);
  },

  // Purchases of the threshold upgrade: 38 in the original game, more until the floor is reached
  get tgThresholdCap() {
    if (!this.tgCapLifted) return 38;
    return 38 + Math.ceil(Math.log(C.tgThresholdFloor / 0.35) / Math.log(C.tgThresholdStep));
  },
};

// Older saves may carry row 18 achievements from the original game; all of them need the Depth Core now
EventHub.logic.on(GAME_EVENT.GAME_LOAD, () => {
  if (DeepStudies.isUnlocked || player.achievementBits[17] === 0) return;
  player.achievementBits[17] = 0;
  Achievements._power.invalidate();
});
