<script>
import PrimaryButton from "@/components/PrimaryButton";

export default {
  name: "NexusTrialsTab",
  components: {
    PrimaryButton
  },
  data() {
    return {
      total: 0,
      maxTotal: 18,
      confirm: true,
      gain: new Decimal(0),
      progress: 0,
      canComplete: false,
      timeLeft: Infinity,
      trials: NexusTrial.all.map(() => ({
        isUnlocked: false,
        completions: 0,
        isRunning: false,
        goal: new Decimal(0),
        best: new Decimal(0),
        hours: 0,
        restriction: "",
        rewardNow: "",
        rewardNext: "",
      })),
    };
  },
  computed: {
    allTrials: () => NexusTrial.all,
    maxCompletions: () => TRIAL_CONFIG.maxCompletions,
  },
  methods: {
    update() {
      this.total = NexusTrials.totalCompletions;
      this.maxTotal = NexusTrials.maxTotalCompletions;
      this.confirm = player.nexus.trials.confirm;
      this.gain.copyFrom(Nexus.gainedPoints);
      this.progress = NexusTrials.displayProgress;
      this.canComplete = NexusTrials.canComplete;
      this.timeLeft = NexusTrials.timeToComplete;
      for (const trial of NexusTrial.all) {
        const data = this.trials[trial.id - 1];
        data.isUnlocked = trial.isUnlocked;
        data.completions = trial.completions;
        data.isRunning = trial.isRunning;
        data.goal.copyFrom(trial.goal);
        data.best.copyFrom(trial.best);
        data.hours = trial.progressHours;
        data.restriction = trial.restrictionText;
        data.rewardNow = trial.rewardText();
        data.rewardNext = trial.isFullyCompleted ? "" : trial.rewardText(trial.completions + 1);
      }
    },
    start(trial) {
      trial.requestStart();
    },
    exit() {
      NexusTrials.exit();
    },
    toggleConfirm() {
      player.nexus.trials.confirm = !player.nexus.trials.confirm;
    },
    pips(completions) {
      return Array.range(0, this.maxCompletions).map(i => (i < completions ? "●" : "○")).join("");
    },
    timeLeftText() {
      if (this.canComplete) return "Complete it with the Nexus button";
      if (!Number.isFinite(this.timeLeft)) return "Below the goal: progress is paused";
      return `${TimeSpan.fromMilliseconds(this.timeLeft).toStringShort()} left at the current gain`;
    },
    boxClass(data) {
      return {
        "c-trial": true,
        "c-trial--running": data.isRunning,
        "c-trial--done": data.completions >= this.maxCompletions,
        "c-trial--locked": !data.isUnlocked,
      };
    },
  }
};
</script>

<template>
  <div class="l-trials-tab">
    <div class="c-trials__header">
      Trial completions: <b>{{ formatInt(total) }} / {{ formatInt(maxTotal) }}</b>
    </div>
    <div class="c-trials__info">
      A Trial is a Nexus run with a restriction. While the Nexus Points the run would give are at least the goal,
      its progress fills up over real time (faster the further above the goal). At 100%, the Nexus button completes
      it. There is no automatic Nexus in a Trial. Each Trial can be completed {{ formatInt(maxCompletions) }} times.
    </div>
    <PrimaryButton
      class="o-primary-btn--subtab-option"
      @click="toggleConfirm"
    >
      Confirmation on start: {{ confirm ? "ON" : "OFF" }}
    </PrimaryButton>
    <div class="l-trials__grid">
      <div
        v-for="trial in allTrials"
        :key="trial.id"
        :class="boxClass(trials[trial.id - 1])"
      >
        <template v-if="trials[trial.id - 1].isUnlocked">
          <div class="c-trial__name">
            {{ trial.name }}
            <span class="c-trial__pips">{{ pips(trials[trial.id - 1].completions) }}</span>
          </div>
          <div class="c-trial__restriction">
            {{ trials[trial.id - 1].restriction }}
          </div>
          <template v-if="trials[trial.id - 1].completions < maxCompletions">
            <div>
              Goal: {{ format(trials[trial.id - 1].goal, 2) }} Nexus Points in one run,
              then {{ formatInt(trials[trial.id - 1].hours) }} real hours of progress at the goal
            </div>
            <div>Best in this Trial: {{ format(trials[trial.id - 1].best, 2) }} Nexus Points</div>
          </template>
          <div class="c-trial__reward">
            Reward: {{ trials[trial.id - 1].rewardNow }}
            <template v-if="trials[trial.id - 1].rewardNext">
              <br>Next: {{ trials[trial.id - 1].rewardNext }}
            </template>
          </div>
          <template v-if="trials[trial.id - 1].isRunning">
            <div>Current gain: {{ format(gain, 2) }} Nexus Points</div>
            <div class="c-trial__bar">
              <div
                class="c-trial__bar-fill"
                :style="{ width: `${progress * 100}%` }"
              />
            </div>
            <div>{{ formatPercents(progress, 1) }} ({{ timeLeftText() }})</div>
            <PrimaryButton
              class="c-trial__btn"
              @click="exit"
            >
              Exit (no reset, progress is lost)
            </PrimaryButton>
          </template>
          <div
            v-else-if="trials[trial.id - 1].completions >= maxCompletions"
            class="c-trial__done"
          >
            Completed
          </div>
          <PrimaryButton
            v-else
            class="c-trial__btn"
            @click="start(trial)"
          >
            Start (does a Nexus)
          </PrimaryButton>
        </template>
        <template v-else>
          <div class="c-trial__name">
            ???
          </div>
          <div>Unlocked at {{ formatInt(trial.unlockAt) }} Trial completions in total</div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.l-trials-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  padding: 0.5rem;
}

.c-trials__header {
  font-size: 1.6rem;
  color: var(--color-trial);
}

.c-trials__info {
  max-width: 70rem;
  font-size: 1.2rem;
}

.l-trials__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(30rem, 1fr));
  gap: 1rem;
  width: 100%;
  max-width: 100rem;
}

.c-trial {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.15rem;
  color: var(--color-text);
  background-color: var(--color-base);
  border: 0.2rem solid var(--color-trial);
  border-radius: var(--var-border-radius, 0.5rem);
  padding: 0.8rem;
}

.c-trial--running {
  box-shadow: 0 0 1rem var(--color-trial) inset;
  border-width: 0.3rem;
}

.c-trial--done {
  opacity: 0.8;
}

.c-trial--locked {
  border-style: dashed;
  opacity: 0.6;
}

.c-trial__name {
  font-size: 1.4rem;
  font-weight: bold;
  color: var(--color-trial);
}

.c-trial__pips {
  margin-left: 0.5rem;
  letter-spacing: 0.2rem;
}

.c-trial__restriction {
  font-style: italic;
}

.c-trial__reward {
  font-size: 1.05rem;
}

.c-trial__bar {
  width: 90%;
  height: 1rem;
  border: 0.1rem solid var(--color-trial);
  border-radius: 0.3rem;
  overflow: hidden;
}

.c-trial__bar-fill {
  height: 100%;
  background-color: var(--color-trial);
}

.c-trial__done {
  font-weight: bold;
  color: var(--color-trial);
}

.c-trial__btn {
  min-width: 18rem;
}
</style>
