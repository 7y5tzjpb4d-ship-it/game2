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
    categories: () => NexusUpgrade.categories,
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
    <div>
      Each purchase multiplies the cost by {{ formatInt(3) }} ({{ formatInt(4) }} for Resonance upgrades),
      and by {{ formatInt(10) }} after level {{ formatInt(10) }}.
    </div>
    <template v-for="category in categories">
      <div
        :key="category.name + '-title'"
        class="c-nexus-tab__category"
        :style="{ color: category.color }"
      >
        {{ category.name }}
      </div>
      <div
        :key="category.name + '-grid'"
        class="l-nexus-tab__grid"
      >
        <NexusUpgradeButton
          v-for="upgrade in category.upgrades"
          :key="upgrade.id"
          :upgrade="upgrade"
        />
      </div>
    </template>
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

.c-nexus-tab__category {
  font-size: 1.3rem;
  font-weight: bold;
  margin-top: 0.5rem;
  margin-bottom: -0.5rem;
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
