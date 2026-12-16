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
      powUnlocked: false,
    };
  },
  computed: {
    repeatable: () => NexusUpgrade.all.filter(u => u.group === "repeat"),
    pow: () => NexusUpgrade.all.filter(u => u.group === "pow"),
    oneTime: () => NexusUpgrade.all.filter(u => u.group === "single"),
  },
  methods: {
    update() {
      this.points.copyFrom(Currency.nexusPoints.value);
      this.powUnlocked = NexusUpgrade.adPow.isUnlocked;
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
      Repeatable upgrades
    </div>
    <div>
      Each purchase multiplies the cost by {{ formatInt(3) }}
      ({{ formatInt(10) }} after level {{ formatInt(10) }}).
    </div>
    <div class="l-nexus-tab__grid">
      <NexusUpgradeButton
        v-for="upgrade in repeatable"
        :key="upgrade.id"
        :upgrade="upgrade"
      />
    </div>
    <div class="c-nexus-tab__section">
      Resonance upgrades
    </div>
    <div v-if="!powUnlocked">
      Unlocked after {{ formatInt(5) }} Nexuses.
    </div>
    <div v-else>
      Up to {{ formatInt(10) }} levels each; each purchase multiplies the cost by {{ formatInt(5) }}.
    </div>
    <div class="l-nexus-tab__grid">
      <NexusUpgradeButton
        v-for="upgrade in pow"
        :key="upgrade.id"
        :upgrade="upgrade"
      />
    </div>
    <div class="c-nexus-tab__section">
      One-time upgrades
    </div>
    <div class="l-nexus-tab__grid">
      <NexusUpgradeButton
        v-for="upgrade in oneTime"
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
