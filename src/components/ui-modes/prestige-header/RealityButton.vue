<script>
// In this mod, the Reality button is replaced with the Nexus button.
export default {
  name: "RealityButton",
  data() {
    return {
      canNexus: false,
      hasRealityStudy: false,
      pointsGained: new Decimal(),
      nextPointEP: new Decimal(),
      nexusTime: 0,
      // Nexus Trials: the button completes the running Trial instead
      inTrial: false,
      trialName: "",
      trialGoal: new Decimal(),
      trialProgress: 0,
      trialTimeLeft: 0,
      canCompleteTrial: false,
    };
  },
  computed: {
    formatPointStats() {
      if (this.pointsGained.gt(0) && this.pointsGained.lt(100)) {
        return `(Next at ${format(this.nextPointEP, 2)} EP)`;
      }
      if (this.pointsGained.lt(Number.MAX_VALUE)) {
        return `(${format(this.pointsGained.divide(this.nexusTime), 2, 2)} NP/min)`;
      }
      return "";
    },
    canComplete() {
      return this.inTrial && this.canCompleteTrial;
    },
    trialTimeText() {
      if (!Number.isFinite(this.trialTimeLeft)) return "";
      return `(${TimeSpan.fromMilliseconds(this.trialTimeLeft).toStringShort()} left)`;
    },
    classObject() {
      const unlocked = this.inTrial ? this.canComplete : this.canNexus;
      return {
        "c-reality-button--unlocked": unlocked,
        "c-reality-button--locked": !unlocked,
      };
    }
  },
  methods: {
    update() {
      this.hasRealityStudy = TimeStudy.reality.isBought;
      this.canNexus = Nexus.isAvailable;
      this.inTrial = NexusTrials.isRunning;
      if (this.inTrial) {
        const trial = NexusTrials.current;
        this.trialName = trial.name;
        this.trialGoal.copyFrom(trial.goal);
        this.trialProgress = NexusTrials.displayProgress;
        this.canCompleteTrial = NexusTrials.canComplete;
        this.trialTimeLeft = NexusTrials.timeToComplete;
        this.pointsGained = Nexus.gainedPoints;
        return;
      }
      if (!this.canNexus) return;
      this.pointsGained = Nexus.gainedPoints;
      this.nextPointEP = Nexus.epRequiredFor(this.pointsGained.plus(1));
      this.nexusTime = Time.thisRealityRealTime.totalMinutes;
    },
    handleClick() {
      if (this.inTrial ? this.canComplete : this.canNexus) Nexus.request();
    }
  }
};
</script>

<template>
  <div class="l-reality-button">
    <button
      class="c-reality-button"
      :class="classObject"
      @click="handleClick"
    >
      <div class="l-reality-button__contents">
        <template v-if="inTrial">
          <template v-if="canComplete">
            <div class="c-reality-button__header">
              Other trials await...
            </div>
            <div>Complete the Trial "{{ trialName }}"</div>
            <div>Nexus Points gained: {{ format(pointsGained, 2) }}</div>
          </template>
          <template v-else-if="trialProgress > 0 || pointsGained.gte(trialGoal)">
            <div class="c-reality-button__header">
              {{ trialName }}
            </div>
            <div>Trial progress: {{ formatPercents(trialProgress, 1) }} {{ trialTimeText }}</div>
            <div v-if="pointsGained.lt(trialGoal)">
              Below the goal ({{ format(pointsGained, 2) }} / {{ format(trialGoal, 2) }}): paused
            </div>
          </template>
          <template v-else>
            <div>Reach {{ format(trialGoal, 2) }} Nexus Points to start the Trial's progress</div>
            <div>Nexus Points gained: {{ format(pointsGained, 2) }}</div>
          </template>
        </template>
        <template v-else-if="canNexus">
          <div class="c-reality-button__header">
            Enter the Nexus
          </div>
          <div>Nexus Points gained: {{ format(pointsGained, 2) }}</div>
          <div>{{ formatPointStats }}</div>
        </template>
        <template v-else-if="hasRealityStudy">
          <div>Get {{ format("1e4000") }} Eternity Points to enter the Nexus</div>
        </template>
        <template v-else>
          <div>Purchase the study in the Eternity tab to unlock the Nexus</div>
        </template>
      </div>
    </button>
  </div>
</template>

<style scoped>

</style>
