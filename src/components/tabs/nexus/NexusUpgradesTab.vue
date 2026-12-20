<script>
import NexusUpgradeButton from "./NexusUpgradeButton";

export default {
  name: "NexusUpgradesTab",
  components: {
    NexusUpgradeButton
  },
  data() {
    return {
      points: new Decimal(0),
    };
  },
  computed: {
    upgrades: () => NexusUpgrade.all,
  },
  methods: {
    update() {
      this.points.copyFrom(Currency.nexusPoints.value);
    }
  }
};
</script>

<template>
  <div class="l-nexus-tab">
    <div class="c-nexus-tab__header">
      You have
      <span class="c-nexus-tab__points">{{ format(points, 2) }}</span>
      {{ pluralize("Nexus Point", points) }}.
    </div>
    <div class="c-nexus-tab__section">
      Nexus upgrades
    </div>
    <div class="c-nexus-tab__info">
      Each level of an upgrade counts as one more equipped level {{ formatInt(1) }} Common Glyph of that type,
      with all of its effects at half strength. Each purchase multiplies the cost by {{ formatInt(3) }},
      and by {{ formatInt(10) }} after level {{ formatInt(10) }}.
    </div>
    <div class="l-nexus-tab__grid">
      <NexusUpgradeButton
        v-for="upgrade in upgrades"
        :key="upgrade.id"
        :upgrade="upgrade"
      />
    </div>
  </div>
</template>

<style scoped>
.l-nexus-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
}

.c-nexus-tab__header {
  font-size: 1.5rem;
}

.c-nexus-tab__section {
  font-size: 1.6rem;
  font-weight: bold;
  color: var(--color-reality);
  margin-top: 0.5rem;
}

.c-nexus-tab__info {
  max-width: 60rem;
}

.c-nexus-tab__points {
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-reality);
}

.l-nexus-tab__grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 100rem;
}
</style>
