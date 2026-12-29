<script>
export default {
  name: "EternityPointsHeader",
  data() {
    return {
      eternityPoints: new Decimal(),
      passiveEP: new Decimal(),
    };
  },
  methods: {
    update() {
      this.eternityPoints.copyFrom(Currency.eternityPoints.value.floor());
      // Passive EP from the Nexus mod (achievement "Eight fathoms"), per real second
      this.passiveEP.copyFrom(DeepStudies.passiveEPPerSecond.times(getGameSpeedupForDisplay()));
    }
  }
};
</script>

<template>
  <div class="c-eternity-tab__header">
    You have
    <span class="c-eternity-tab__eternity-points">{{ format(eternityPoints, 2) }}</span>
    {{ pluralize("Eternity Point", eternityPoints) }}.
    <div v-if="passiveEP.gt(0)">
      (+{{ format(passiveEP, 2, 2) }} EP/s)
    </div>
  </div>
</template>

<style scoped>

</style>
