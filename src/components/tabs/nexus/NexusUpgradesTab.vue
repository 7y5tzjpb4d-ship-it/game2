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
      bondLevels: 0,
      deepUnlocked: false,
      canBuyDepthCore: false,
      trialsUnlocked: false,
      canBuyTrialCore: false,
      hasAbyss: false,
      costDivisor: 1,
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
    depthCoreCost: () => DeepStudies.coreCost,
    depthBondRequirement: () => DeepStudies.bondLevelRequirement,
    depthBondProgress() {
      return Math.clamp(this.bondLevels / this.depthBondRequirement, 0, 1);
    },
    depthPointProgress() {
      return Math.clamp(this.points.toNumber() / this.depthCoreCost.toNumber(), 0, 1);
    },
    trialCoreCost: () => NexusTrials.coreCost,
    // Shown on a log scale, since the cost is far above the Nexus Points of a single Nexus at first
    trialPointProgress() {
      return Math.clamp(this.points.plus(1).log10() / this.trialCoreCost.log10(), 0, 1);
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
      this.bondLevels = Aspects.totalUpgradeLevels;
      this.deepUnlocked = DeepStudies.isUnlocked;
      this.canBuyDepthCore = DeepStudies.canBuyCore;
      this.trialsUnlocked = NexusTrials.isUnlocked;
      this.canBuyTrialCore = NexusTrials.canBuyCore;
      this.hasAbyss = NexusTrials.meetsAbyssRequirement;
      this.costDivisor = DeepStudies.nexusUpgradeCostDivisor;
    },
    buyFluxCore() {
      FluxDimensions.buyCore();
    },
    buyAspectCore() {
      Aspects.buyCore();
    },
    buyDepthCore() {
      DeepStudies.buyCore();
    },
    buyTrialCore() {
      NexusTrials.buyCore();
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
      After level {{ formatInt(50) }}, each purchase multiplies the cost by {{ format(10 ** 1.2, 2, 2) }}
      instead, and this multiplier's exponent grows by {{ formatPercents(0.05) }} with each purchase
      ({{ formatPercents(0.1) }} from level {{ formatInt(64) }} on).
      <template v-if="costDivisor > 1">
        All costs are divided by {{ formatInt(costDivisor) }} (Deep Study "Nexus Discount").
      </template>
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
      <template v-else>
        <div class="c-nexus-tab__info">
          Aspects unlocked: they are in the Aspects tab of the Nexus tab.
        </div>
        <template v-if="!deepUnlocked">
          <div class="c-nexus-tab__section c-core__title c-core--deep">
            Deep Studies
          </div>
          <button
            class="c-core c-core--deep"
            :class="{ 'c-core--available': canBuyDepthCore }"
            @click="buyDepthCore"
          >
            <div class="c-core__name">
              Depth Core
            </div>
            <div>Unlock <b>Deep Studies</b></div>
            <div class="c-core__desc">
              New studies under the Time Study tree, bought with Time Theorems. How many you can hold is set by
              Depth, bought with Nexus Points. Also lifts the purchase caps of Infinity Dimensions, the Infinity Point
              multiplier and the Tachyon Galaxy threshold upgrade, at a steeper cost.
            </div>
            <div class="c-core__req">
              Requires {{ formatInt(depthBondRequirement) }} Bond Upgrade levels in total
            </div>
            <div class="c-core__bar">
              <div
                class="c-core__bar-fill"
                :style="{ width: `${depthBondProgress * 100}%` }"
              />
            </div>
            <div>{{ formatInt(bondLevels) }} / {{ formatInt(depthBondRequirement) }} levels</div>
            <div class="c-core__req">
              Cost: {{ format(depthCoreCost, 2) }} Nexus Points
            </div>
            <div class="c-core__bar">
              <div
                class="c-core__bar-fill"
                :style="{ width: `${depthPointProgress * 100}%` }"
              />
            </div>
            <div>
              {{ formatPercents(depthPointProgress, 2) }} ({{ format(points, 2) }} / {{ format(depthCoreCost, 2) }})
            </div>
          </button>
        </template>
        <template v-else>
          <div class="c-nexus-tab__info">
            Deep Studies unlocked: they have their own tab in the Eternity tab.
          </div>
          <template v-if="!trialsUnlocked">
            <div class="c-nexus-tab__section c-core__title c-core--trial">
              Nexus Trials
            </div>
            <button
              class="c-core c-core--trial"
              :class="{ 'c-core--available': canBuyTrialCore }"
              @click="buyTrialCore"
            >
              <div class="c-core__name">
                Trial Core
              </div>
              <div>Unlock <b>Nexus Trials</b></div>
              <div class="c-core__desc">
                Six Nexus runs with heavy restrictions, each completable three times for strong permanent rewards.
                They are in the Challenges tab.
              </div>
              <div class="c-core__req">
                Requires the Abyss (Deep Studies): {{ hasAbyss ? "held" : "not held" }}
              </div>
              <div class="c-core__bar">
                <div
                  class="c-core__bar-fill"
                  :style="{ width: `${hasAbyss ? 100 : 0}%` }"
                />
              </div>
              <div class="c-core__req">
                Cost: {{ format(trialCoreCost, 2) }} Nexus Points
              </div>
              <div class="c-core__bar">
                <div
                  class="c-core__bar-fill"
                  :style="{ width: `${trialPointProgress * 100}%` }"
                />
              </div>
              <div>
                {{ format(points, 2) }} / {{ format(trialCoreCost, 2) }}
              </div>
            </button>
          </template>
          <div
            v-else
            class="c-nexus-tab__info"
          >
            Nexus Trials unlocked: they are in the Nexus Trials tab of the Challenges tab.
          </div>
        </template>
      </template>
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

.c-core--trial {
  --core-color: var(--color-trial);
}

.c-core--deep {
  --core-color: var(--color-deep);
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
