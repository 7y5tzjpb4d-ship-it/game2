import { DC } from "./constants";

// Nexus Trials (the part of the Nexus mod after Deep Studies).
// Unlocked by buying the Trial Core with Nexus Points once the Abyss is held. A Trial is a Nexus run with a
// restriction. Once the Nexus Points the run would give reach the goal, the Nexus button completes the Trial (and
// does a Nexus). Each Trial can be completed three times, with a higher goal each time, and its reward grows with
// every completion. (There was a progress bar that filled for 2 / 4 / 8 real hours after the goal; the user found
// it confusing that reaching the goal did not complete the Trial, so it was removed.)
// Completions, rewards and the Trial Core are kept on Nexus.

export const TRIAL_CONFIG = {
  coreCost: DC.E40,
  maxCompletions: 3,
  // Achievement 198: a second or later completion within this many real ms of starting the Trial
  fastCompletionTime: 5 * 60 * 1000,
  // Lone Dimension: production of the Antimatter Dimensions above this tier is raised to this power (0 stops them;
  // that was far too heavy: 31 orders of magnitude below a normal run instead of about 5)
  loneMaxTier: 1,
  loneProductionPow: 0.97,
  adPowerReward: 0.01,
  // Forgotten Challenges: the multipliers of Infinity Challenges 1, 3, 6 and 8 are raised to 1 + this × completions.
  // (Its first reward, Eternity Challenge rewards past 5 completions, jumped NP from 1e61 to 1e92 at once in the sim.)
  icRewardPowerReward: 0.1,
  npReward: 10,
  galaxyReward: 0.05,
  // Fading Eternity: EP gain power in the Trial by completion, and the reward per completion
  epPowers: [0.7, 0.5, 0.3],
  epPowerReward: 0.01,
  // Shallow Waters: Depth and third-row Deep Studies at the first two completions (each usable at once; the first
  // completion used to give Depth alone, which did nothing before the second), and a power on Deep Study effects
  // at the third
  shallowDepth: 2,
  deepEffectPower: 1.1,
};
const C = TRIAL_CONFIG;

const TRIAL_CONFIGS = [
  {
    id: 1, key: "lone", name: "Lone Dimension", unlockAt: 0,
    goals: [1e37, 1e46, 1e55],
    restriction: () => `Production of Antimatter Dimensions 2-8 is raised to the power of ${
      format(C.loneProductionPow, 2, 2)}.`,
    reward: c => `Antimatter Dimension multipliers ^${format(1 + C.adPowerReward * c, 2, 2)}`,
  },
  {
    id: 2, key: "shallow", name: "Shallow Waters", unlockAt: 0,
    goals: [1e39, 1e48, 1e57],
    restriction: () => "Deep Studies and Flux have no effect.",
    reward: c => {
      if (c === 0) return "No reward yet";
      const text = `Depth +${formatInt(NexusTrials.shallowDepth(c))}, hold ${
        formatInt(NexusTrials.thirdRowLimit(c))} Deep Studies of the third row at once`;
      return c >= 3 ? `${text}, Deep Study effects ${formatPow(C.deepEffectPower, 1, 1)}` : text;
    },
  },
  {
    id: 3, key: "forgotten", name: "Forgotten Challenges", unlockAt: 2,
    goals: [1e38, 1e47, 1e56],
    restriction: () => "Eternity Challenge and Infinity Challenge rewards have no effect.",
    reward: c => (c === 0
      ? "No reward yet"
      : `The multipliers from Infinity Challenge 1, 3, 6 and 8 rewards are raised
        ${formatPow(1 + C.icRewardPowerReward * c, 1, 1)}`),
  },
  {
    id: 4, key: "narrow", name: "Narrow Path", unlockAt: 4,
    goals: [1e43, 1e52, 1e61],
    restriction: () => "Time Studies 121-143 and 201-234 have no effect.",
    reward: c => `Nexus Point gain ${formatX(Math.pow(C.npReward, c))}`,
  },
  {
    id: 5, key: "galaxy", name: "Galaxy Collapse", unlockAt: 6,
    goals: [1e40, 1e47, 1e54],
    restriction: () => "Tachyon Galaxies and Replicanti Galaxies count as 0.",
    reward: c => `Tachyon Galaxies and Replicanti Galaxies ${formatX(1 + C.galaxyReward * c, 2, 2)}`,
  },
  {
    // The goal goes down as the restriction gets stronger: under EP^p, the run grows only p times as fast
    id: 6, key: "fading", name: "Fading Eternity", unlockAt: 8,
    goals: [1e41, 1e34, 1e24],
    restriction: c => `Eternity Point gain is raised to the power of ${format(C.epPowers[Math.min(c, 2)], 1, 1)}
      (stronger after each completion).`,
    reward: c => `Eternity Point gain ^${format(1 + C.epPowerReward * c, 2, 2)}`,
  },
];

class NexusTrialState {
  constructor(config) {
    this.config = config;
  }

  get id() { return this.config.id; }

  get name() { return this.config.name; }

  get completions() {
    return player.nexus.trials.completions[this.id - 1];
  }

  set completions(value) {
    player.nexus.trials.completions[this.id - 1] = value;
  }

  get isFullyCompleted() {
    return this.completions >= C.maxCompletions;
  }

  get unlockAt() {
    return this.config.unlockAt;
  }

  get isUnlocked() {
    return NexusTrials.isUnlocked && NexusTrials.totalCompletions >= this.unlockAt;
  }

  get isRunning() {
    return player.nexus.trials.current === this.id;
  }

  // Goal for the next completion (the last one once fully completed)
  get goal() {
    return new Decimal(this.config.goals[Math.min(this.completions, C.maxCompletions - 1)]);
  }

  get best() {
    return player.nexus.trials.best[this.id - 1];
  }

  set best(value) {
    player.nexus.trials.best[this.id - 1] = value;
  }

  get restrictionText() {
    return this.config.restriction(this.completions);
  }

  rewardText(completions = this.completions) {
    return this.config.reward(completions);
  }

  get canStart() {
    return this.isUnlocked && !this.isFullyCompleted && !this.isRunning;
  }

  requestStart() {
    if (!this.canStart) return;
    if (!player.nexus.trials.confirm) {
      this.start();
      return;
    }
    Modal.message.show(`Start the Trial "${this.name}"? This does a Nexus (you gain its Nexus Points as usual).
      <br>Restriction: ${this.restrictionText}
      <br>Goal: ${format(this.goal, 2)} Nexus Points in one run. Once reached, complete it with the Nexus button.
      <br>Close this to cancel.`, { callback: () => this.start(), closeButton: true });
  }

  start() {
    if (!this.canStart) return;
    // Any other Trial ends first (without completion), so the reset happens unrestricted
    NexusTrials.exit();
    Nexus.reset(true);
    NexusTrials.clearRun();
    player.nexus.trials.current = this.id;
    NexusTrials.invalidateCaches();
  }
}

const nexusTrials = TRIAL_CONFIGS.map(c => new NexusTrialState(c));
export const NexusTrial = id => nexusTrials[id - 1];
NexusTrial.all = nexusTrials;
for (const trial of nexusTrials) NexusTrial[trial.config.key] = trial;

export const NexusTrials = {
  get isUnlocked() {
    return player.nexus.trials.unlocked;
  },

  get coreCost() {
    return C.coreCost;
  },

  get meetsAbyssRequirement() {
    return DeepStudy.Abyss.isBought;
  },

  get canBuyCore() {
    return !this.isUnlocked && DeepStudies.isUnlocked && this.meetsAbyssRequirement &&
      Currency.nexusPoints.gte(C.coreCost);
  },

  buyCore() {
    if (!this.canBuyCore) return;
    Currency.nexusPoints.subtract(C.coreCost);
    player.nexus.trials.unlocked = true;
    EventHub.dispatch(GAME_EVENT.TRIAL_CORE_BOUGHT);
  },

  get current() {
    const id = player.nexus.trials.current;
    return id === 0 ? null : NexusTrial(id);
  },

  get isRunning() {
    return player.nexus.trials.current !== 0;
  },

  get totalCompletions() {
    return player.nexus.trials.completions.sum();
  },

  get maxTotalCompletions() {
    return C.maxCompletions * nexusTrials.length;
  },

  get canComplete() {
    const trial = this.current;
    return trial !== null && Nexus.gainedPoints.gte(trial.goal);
  },


  tick() {
    const trial = this.current;
    if (trial === null) return;
    const gain = Nexus.gainedPoints;
    if (gain.gt(trial.best)) trial.best = gain;
  },

  // Achievement 198: a second or later completion soon after starting the Trial (the Trial's run starts with it)
  get isFastCompletion() {
    const trial = this.current;
    return trial !== null && trial.completions >= 1 &&
      player.records.thisReality.realTime <= C.fastCompletionTime;
  },

  // Called by the Nexus button once the goal is reached: Nexus, then count the completion
  complete() {
    if (!this.canComplete) return;
    const trial = this.current;
    if (this.isFastCompletion) Achievement(198).unlock();
    Nexus.reset(true);
    trial.completions = Math.min(trial.completions + 1, C.maxCompletions);
    this.clearRun();
    this.invalidateCaches();
    EventHub.dispatch(GAME_EVENT.TRIAL_COMPLETED);
    GameUI.notify.success(`Trial "${trial.name}" completed (${formatInt(trial.completions)}/${
      formatInt(C.maxCompletions)})`);
  },

  // Leaves the current Trial without a reset or a completion
  exit() {
    if (!this.isRunning) return;
    this.clearRun();
    this.invalidateCaches();
  },

  clearRun() {
    player.nexus.trials.current = 0;
  },

  invalidateCaches() {
    GameCache.dimensionMultDecrease.invalidate();
    GameCache.tickSpeedMultDecrease.invalidate();
  },

  // ---- Restrictions and rewards ----
  get adPower() {
    return 1 + C.adPowerReward * NexusTrial.lone.completions;
  },

  shallowDepth(c = NexusTrial.shallow.completions) {
    return (c >= 1 ? C.shallowDepth : 0) + (c >= 2 ? C.shallowDepth : 0);
  },

  thirdRowLimit(c = NexusTrial.shallow.completions) {
    return 1 + (c >= 1 ? 1 : 0) + (c >= 2 ? 1 : 0);
  },

  // Power on the effects of Deep Studies (third Shallow Waters completion)
  get deepEffectPower() {
    return NexusTrial.shallow.completions >= 3 ? C.deepEffectPower : 1;
  },

  // Forgotten Challenges reward: power on the multipliers of Infinity Challenge 1, 3, 6 and 8 rewards
  icRewardPower(c = NexusTrial.forgotten.completions) {
    return 1 + C.icRewardPowerReward * c;
  },

  // Narrow Path reward and achievement 192
  get npMultiplier() {
    return Math.pow(C.npReward, NexusTrial.narrow.completions) * (Achievement(192).isUnlocked ? 10 : 1);
  },

  // Achievement 196
  get bondMultiplier() {
    return Achievement(196).isUnlocked ? 10 : 1;
  },

  // Multiplier on Tachyon and Replicanti Galaxies
  get galaxyFactor() {
    if (NexusTrial.galaxy.isRunning) return 0;
    return 1 + C.galaxyReward * NexusTrial.galaxy.completions;
  },

  // Fading Eternity: power on Eternity Point gain, its restriction in the Trial and its reward otherwise
  get epPower() {
    const trial = NexusTrial.fading;
    if (trial.isRunning) return C.epPowers[Math.min(trial.completions, 2)];
    return 1 + C.epPowerReward * trial.completions;
  },

  isTimeStudyDisabled(id) {
    return NexusTrial.narrow.isRunning && ((id >= 121 && id <= 143) || (id >= 201 && id <= 234));
  },
};
