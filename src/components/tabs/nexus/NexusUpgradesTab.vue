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
      fluxUnlocked: false,
      canBuyFluxCore: false,
    };
  },
  computed: {
    upgrades: () => NexusUpgrade.all,
    fluxCoreCost: () => FluxDimensions.coreCost,
    fluxCoreProgress() {
      return Math.clampMax(this.points.toNumber() / this.fluxCoreCost.toNumber(), 1);
    },
  },
  methods: {
    update() {
      this.points.copyFrom(Currency.nexusPoints.value);
      this.fluxUnlocked = FluxDimensions.isUnlocked;
      this.canBuyFluxCore = FluxDimensions.canBuyCore;
    },
    buyFluxCore() {
      FluxDimensions.buyCore();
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
      Each purchase multiplies the cost by {{ formatInt(3) }},
      and by {{ formatInt(10) }} after level {{ formatInt(10) }}.
    </div>
    <div class="l-nexus-tab__grid">
      <NexusUpgradeButton
        v-for="upgrade in upgrades"
        :key="upgrade.id"
        :upgrade="upgrade"
      />
    </div>
    <template v-if="!fluxUnlocked">
      <div class="c-nexus-tab__section c-flux-core__title">
        Next Chapter
      </div>
      <button
        class="c-flux-core"
        :class="{ 'c-flux-core--available': canBuyFluxCore }"
        @click="buyFluxCore"
      >
        <div class="c-flux-core__name">
          Flux Core
        </div>
        <div>Unlock Chapter {{ formatInt(1) }}: <b>Flux Dimensions</b></div>
        <div class="c-flux-core__desc">
          New Dimensions bought with Dilated Time. Their Flux boosts Dilated Time,
          Tachyon Particles and Nexus Point gain.
        </div>
        <div class="c-flux-core__bar">
          <div
            class="c-flux-core__bar-fill"
            :style="{ width: `${fluxCoreProgress * 100}%` }"
          />
        </div>
        <div>{{ formatPercents(fluxCoreProgress, 2) }} ({{ format(points, 2) }} / {{ format(fluxCoreCost, 2) }})</div>
        <div>Cost: {{ format(fluxCoreCost, 2) }} Nexus Points</div>
      </button>
    </template>
    <div
      v-else
      class="c-nexus-tab__info"
    >
      Chapter {{ formatInt(1) }} unlocked: Flux Dimensions are in the Dimensions tab.
    </div>
  </div>
</template>

<style scoped>
.c-flux-core__title {
  margin-top: 1.5rem;
  color: var(--color-dilation);
}

.c-flux-core {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  width: 57rem;
  max-width: 95%;
  min-height: 10rem;
  font-family: Typewriter, serif;
  font-size: 1.1rem;
  color: var(--color-text);
  background-color: var(--color-base);
  border: 0.2rem solid var(--color-dilation);
  border-radius: var(--var-border-radius, 0.5rem);
  box-shadow: 0 0 1rem var(--color-dilation) inset;
  padding: 1rem;
  cursor: default;
}

.c-flux-core--available {
  cursor: pointer;
  box-shadow: 0 0 1rem var(--color-dilation) inset, 0 0 1rem var(--color-dilation);
}

.c-flux-core__name {
  font-size: 1.5rem;
  color: var(--color-dilation);
}

.c-flux-core__desc {
  font-size: 1rem;
  opacity: 0.85;
}

.c-flux-core__bar {
  width: 80%;
  height: 1.2rem;
  border: 0.1rem solid var(--color-dilation);
  border-radius: 0.3rem;
  overflow: hidden;
  margin-top: 0.4rem;
}

.c-flux-core__bar-fill {
  height: 100%;
  background: var(--color-dilation);
}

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
