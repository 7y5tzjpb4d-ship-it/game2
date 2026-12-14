<script>
export default {
  name: "NexusMilestonesTab",
  data() {
    return {
      nexusCount: 0,
      bestRealTime: 0,
      hasBestTime: false,
      reachedMilestones: [],
      reachedSpeedMilestones: [],
    };
  },
  computed: {
    milestones: () => NexusMilestone.all,
    speedMilestones: () => NexusSpeedMilestone.all,
  },
  methods: {
    update() {
      this.nexusCount = player.nexus.count;
      this.bestRealTime = player.nexus.bestRealTime;
      this.hasBestTime = this.bestRealTime < 999999999999;
      this.reachedMilestones = this.milestones.map(m => m.isReached);
      this.reachedSpeedMilestones = this.speedMilestones.map(m => m.isReached);
    },
    timeText(ms) {
      return TimeSpan.fromMilliseconds(ms).toStringShort();
    },
    nexusText(count) {
      return `${formatInt(count)} ${count === 1 ? "Nexus" : "Nexuses"}`;
    },
    durationText(ms) {
      const minutes = ms / 60000;
      if (minutes < 60) return quantifyInt("minute", minutes);
      return quantifyInt("hour", minutes / 60);
    },
    rewardClass(isReached) {
      return {
        "c-nexus-milestone__reward": true,
        "c-nexus-milestone__reward--reached": isReached,
      };
    }
  }
};
</script>

<template>
  <div class="l-nexus-milestones">
    <div>You have entered the Nexus {{ quantifyInt("time", nexusCount) }}.</div>
    <div class="l-nexus-milestones__grid">
      <div
        v-for="(milestone, i) in milestones"
        :key="milestone.id"
        class="l-nexus-milestone"
      >
        <span class="c-nexus-milestone__goal">{{ nexusText(milestone.config.nexuses) }}:</span>
        <div :class="rewardClass(reachedMilestones[i])">
          {{ milestone.config.reward }}
        </div>
      </div>
    </div>
    <div class="c-nexus-milestones__title">
      Speed Milestones
    </div>
    <div>
      Your fastest Nexus took {{ hasBestTime ? timeText(bestRealTime) : "(none yet)" }} of real time.
      These are rewarded by entering the Nexus quickly enough.
    </div>
    <div class="l-nexus-milestones__grid">
      <div
        v-for="(milestone, i) in speedMilestones"
        :key="milestone.id"
        class="l-nexus-milestone"
      >
        <span class="c-nexus-milestone__goal">Under {{ durationText(milestone.config.time) }}:</span>
        <div :class="rewardClass(reachedSpeedMilestones[i])">
          {{ milestone.config.reward }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.l-nexus-milestones {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
}

.c-nexus-milestones__title {
  font-size: 1.6rem;
  font-weight: bold;
  margin-top: 1rem;
}

.l-nexus-milestones__grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 100rem;
}

.l-nexus-milestone {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0.5rem;
}

.c-nexus-milestone__goal {
  font-weight: bold;
  margin-bottom: 0.3rem;
}

.c-nexus-milestone__reward {
  display: flex;
  width: 25rem;
  min-height: 8rem;
  justify-content: center;
  align-items: center;
  font-family: Typewriter, serif;
  font-size: 1.1rem;
  font-weight: bold;
  color: black;
  background-color: dimgrey;
  border: 0.1rem solid var(--color-reality);
  border-radius: var(--var-border-radius, 0.4rem);
  padding: 0.5rem;
}

.c-nexus-milestone__reward--reached {
  background-color: var(--color-reality);
}
</style>
