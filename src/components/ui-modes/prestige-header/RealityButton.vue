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
    classObject() {
      return {
        "c-reality-button--unlocked": this.canNexus,
        "c-reality-button--locked": !this.canNexus,
      };
    }
  },
  methods: {
    update() {
      this.hasRealityStudy = TimeStudy.reality.isBought;
      this.canNexus = Nexus.isAvailable;
      if (!this.canNexus) return;
      this.pointsGained = Nexus.gainedPoints;
      this.nextPointEP = Nexus.epRequiredFor(this.pointsGained.plus(1));
      this.nexusTime = Time.thisRealityRealTime.totalMinutes;
    },
    handleClick() {
      if (this.canNexus) Nexus.request();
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
        <template v-if="canNexus">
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
