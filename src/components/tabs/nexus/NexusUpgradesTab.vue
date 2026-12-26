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
      flux: new Decimal(0),
      fluxUnlocked: false,
      canBuyFluxCore: false,
      aspectsUnlocked: false,
      canBuyAspectCore: false,
    };
  },
  computed: {
    upgrades: () => NexusUpgrade.all,
    fluxCoreCost: () => FluxDimensions.coreCost,
    fluxCoreProgress() {
      return Math.clampMax(this.points.toNumber() / this.fluxCoreCost.toNumber(), 1);
    },
    aspectCoreCost: () => Aspects.coreCost,
    aspectFluxRequirement: () => Aspects.fluxRequirement,
    // Flux progress is shown on a log scale, since Flux grows over many orders of magnitude
    aspectFluxProgress() {
      return Math.clamp(this.flux.plus(1).log10() / this.aspectFluxRequirement.log10(), 0, 1);
    },
    aspectPointProgress() {
      return Math.clamp(this.points.toNumber() / this.aspectCoreCost.toNumber(), 0, 1);
    },
  },
  methods: {
    update() {
      this.points.copyFrom(Currency.nexusPoints.value);
      this.flux.copyFrom(FluxDimensions.flux);
      this.fluxUnlocked = FluxDimensions.isUnlocked;
      this.canBuyFluxCore = FluxDimensions.canBuyCore;
      this.aspectsUnlocked = Aspects.isUnlocked;
      this.canBuyAspectCore = Aspects.canBuyCore;
    },
    buyFluxCore() {
      FluxDimensions.buyCore();
    },
    buyAspectCore() {
      Aspects.buyCore();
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
      <div class="c-nexus-tab__section c-core__title">
        New Dimensions
      </div>
      <button
        class="c-core"
        :class="{ 'c-core--available': canBuyFluxCore }"
        @click="buyFluxCore"
      >
        <div class="c-core__name">
          Flux Core
        </div>
        <div>Unlock <b>Flux Dimensions</b></div>
        <div class="c-core__desc">
          New Dimensions bought with Dilated Time. Their Flux boosts Dilated Time
          and Nexus Point gain.
        </div>
        <div class="c-core__bar">
          <div
            class="c-core__bar-fill"
            :style="{ width: `${fluxCoreProgress * 100}%` }"
          />
        </div>
        <div>{{ formatPercents(fluxCoreProgress, 2) }} ({{ format(points, 2) }} / {{ format(fluxCoreCost, 2) }})</div>
        <div>Cost: {{ format(fluxCoreCost, 2) }} Nexus Points</div>
      </button>
    </template>
    <template v-else>
      <div class="c-nexus-tab__info">
        Flux Dimensions unlocked: they are in the Dimensions tab.
      </div>
      <template v-if="!aspectsUnlocked">
        <div class="c-nexus-tab__section c-core__title c-core--aspect">
          Aspects
        </div>
        <button
          class="c-core c-core--aspect"
          :class="{ 'c-core--available': canBuyAspectCore }"
          @click="buyAspectCore"
        >
          <div class="c-core__name">
            Aspect Core
          </div>
          <div>Unlock <b>Aspects</b> and <b>Bonds</b></div>
          <div class="c-core__desc">
            Every Nexus also gives Aspect Energy equal to the Nexus Points gained. Pairs of Aspects form Bonds,
            which produce currencies for new upgrades.
          </div>
          <div class="c-core__req">
            Requires {{ format(aspectFluxRequirement) }} Flux
          </div>
          <div class="c-core__bar">
            <div
              class="c-core__bar-fill"
              :style="{ width: `${aspectFluxProgress * 100}%` }"
            />
          </div>
          <div>{{ format(flux, 2) }} / {{ format(aspectFluxRequirement) }} Flux</div>
          <div class="c-core__req">
            Cost: {{ format(aspectCoreCost, 2) }} Nexus Points
          </div>
          <div class="c-core__bar">
            <div
              class="c-core__bar-fill"
              :style="{ width: `${aspectPointProgress * 100}%` }"
            />
          </div>
          <div>
            {{ formatPercents(aspectPointProgress, 2) }} ({{ format(points, 2) }} / {{ format(aspectCoreCost, 2) }})
          </div>
        </button>
      </template>
      <div
        v-else
        class="c-nexus-tab__info"
      >
        Aspects unlocked: they are in the Aspects tab of the Nexus tab.
      </div>
    </template>
  </div>
</template>

<style scoped>
.c-nexus-tab__section.c-core__title {
  margin-top: 1.5rem;
  color: var(--core-color);
}

.c-core {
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
  border: 0.2rem solid var(--core-color);
  border-radius: var(--var-border-radius, 0.5rem);
  box-shadow: 0 0 1rem var(--core-color) inset;
  padding: 1rem;
  cursor: default;
}

.c-core__title,
.c-core {
  --core-color: var(--color-dilation);
}

.c-core--aspect {
  --core-color: var(--color-aspect);
}

.c-core--available {
  cursor: pointer;
  box-shadow: 0 0 1rem var(--core-color) inset, 0 0 1rem var(--core-color);
}

.c-core__name {
  font-size: 1.5rem;
  color: var(--core-color);
}

.c-core__desc {
  font-size: 1rem;
  opacity: 0.85;
}

.c-core__req {
  margin-top: 0.4rem;
  font-weight: bold;
}

.c-core__bar {
  width: 80%;
  height: 1.2rem;
  border: 0.1rem solid var(--core-color);
  border-radius: 0.3rem;
  overflow: hidden;
  margin-top: 0.4rem;
}

.c-core__bar-fill {
  height: 100%;
  background: var(--core-color);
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
