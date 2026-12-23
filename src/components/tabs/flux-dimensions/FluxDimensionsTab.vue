<script>
import FluxDimensionRow from "./FluxDimensionRow";
import PrimaryButton from "@/components/PrimaryButton";
import PrimaryToggleButton from "@/components/PrimaryToggleButton";

export default {
  name: "FluxDimensionsTab",
  components: {
    FluxDimensionRow,
    PrimaryButton,
    PrimaryToggleButton
  },
  data() {
    return {
      dilatedTime: new Decimal(0),
      flux: new Decimal(0),
      fluxPerSecond: new Decimal(0),
      dtMultiplier: new Decimal(1),
      tpMultiplier: new Decimal(1),
      npMultiplier: 1,
      boosts: 0,
      reqTier: 4,
      reqAmount: 0,
      reqBought: 0,
      canBoost: false,
      allTiersUnlocked: false,
      autoBoost: false,
    };
  },
  computed: {
    boostMult() {
      return FLUX_CONFIG.multPerExtraBoost;
    },
    tierName() {
      return ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"][this.reqTier - 1];
    },
    boostReward() {
      return this.allTiersUnlocked
        ? `to multiply all Flux Dimensions by ${formatX(this.boostMult)}`
        : `to unlock the ${["5th", "6th", "7th", "8th"][this.boosts]} Flux Dimension`;
    }
  },
  watch: {
    autoBoost(newValue) {
      player.nexus.flux.autoBoost = newValue;
    }
  },
  methods: {
    update() {
      this.dilatedTime.copyFrom(Currency.dilatedTime.value);
      this.flux.copyFrom(FluxDimensions.flux);
      this.fluxPerSecond.copyFrom(FluxDimensions.fluxPerSecond.times(getGameSpeedupFactor()));
      this.dtMultiplier.copyFrom(FluxDimensions.dtMultiplier);
      this.tpMultiplier.copyFrom(FluxDimensions.tpMultiplier);
      this.npMultiplier = FluxDimensions.npMultiplier;
      this.boosts = FluxDimensions.boosts;
      const req = FluxDimensions.boostRequirement;
      this.reqTier = req.tier;
      this.reqAmount = req.amount;
      this.reqBought = FluxDimension(req.tier).bought;
      this.canBoost = FluxDimensions.canBoost;
      this.allTiersUnlocked = FluxDimensions.unlockedTiers >= 8;
      this.autoBoost = player.nexus.flux.autoBoost;
    },
    maxAll() {
      FluxDimensions.maxAll();
    },
    toggleAllAutobuyers() {
      FluxDimensions.toggleAllAutobuyers();
    },
    boost() {
      FluxDimensions.boost();
    }
  }
};
</script>

<template>
  <div class="l-time-dim-tab l-centered-vertical-tab">
    <div class="c-subtab-option-container">
      <PrimaryButton
        class="o-primary-btn--subtab-option"
        @click="maxAll"
      >
        Max all
      </PrimaryButton>
      <PrimaryButton
        class="o-primary-btn--subtab-option"
        @click="toggleAllAutobuyers"
      >
        Toggle all autobuyers
      </PrimaryButton>
    </div>
    <div>
      <p>
        You have <span class="c-flux-accent">{{ format(dilatedTime, 2, 1) }}</span> Dilated Time.
      </p>
      <p class="c-flux-amount">
        You have <span class="c-flux-accent">{{ format(flux, 2, 1) }}</span> Flux,
      </p>
      <p>
        multiplying Dilated Time gain by <span class="c-flux-accent">{{ formatX(dtMultiplier, 2, 2) }}</span>,
        Tachyon Particle gain by <span class="c-flux-accent">{{ formatX(tpMultiplier, 2, 2) }}</span>
      </p>
      <p>
        and Nexus Point gain by <span class="c-flux-accent">{{ formatX(npMultiplier, 2, 2) }}</span>.
      </p>
      <p class="c-flux-note">
        You are getting {{ format(fluxPerSecond, 2, 1) }} Flux per second.
      </p>
    </div>
    <div class="l-dimensions-container">
      <FluxDimensionRow
        v-for="tier in 8"
        :key="tier"
        :tier="tier"
      />
    </div>
    <div class="l-flux-boost">
      <button
        class="o-primary-btn c-flux-boost-btn"
        :class="{ 'o-primary-btn--disabled': !canBoost }"
        @click="boost"
      >
        <b>Flux Boost ({{ formatInt(boosts) }})</b>
        <br>
        Requires: {{ formatInt(reqAmount) }} purchases of the {{ tierName }} Flux Dimension
        ({{ formatInt(Math.min(reqBought, reqAmount)) }}/{{ formatInt(reqAmount) }})
        <br>
        Reset Flux and Flux Dimensions
        <br>
        {{ boostReward }}
      </button>
      <PrimaryToggleButton
        v-model="autoBoost"
        class="o-primary-btn--buy-td-auto c-flux-boost-auto"
        label="Auto:"
      />
    </div>
    <div class="c-flux-note">
      Each purchase doubles that Flux Dimension. After all {{ formatInt(8) }} are unlocked,
      each Flux Boost multiplies all Flux Dimensions by {{ formatX(boostMult) }}.
      <br>
      Flux, Flux Dimensions and Flux Boosts are kept on Nexus.
    </div>
  </div>
</template>

<style scoped>
.c-flux-accent {
  font-weight: bold;
  color: var(--color-dilation);
}

.c-flux-amount {
  font-size: 1.4rem;
  margin: 0.6rem 0;
}

.c-flux-note {
  opacity: 0.8;
}

.l-flux-boost {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 1rem 0;
}

.c-flux-boost-btn {
  width: 38rem;
  height: auto;
  line-height: 1.5;
  border-color: var(--color-dilation);
  padding: 0.8rem;
}

.c-flux-boost-auto {
  height: 6rem;
}
</style>
