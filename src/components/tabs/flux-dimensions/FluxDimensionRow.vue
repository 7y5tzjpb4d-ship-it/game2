<script>
import GenericDimensionRowText from "@/components/GenericDimensionRowText";
import PrimaryButton from "@/components/PrimaryButton";
import PrimaryToggleButton from "@/components/PrimaryToggleButton";

export default {
  name: "FluxDimensionRow",
  components: {
    GenericDimensionRowText,
    PrimaryButton,
    PrimaryToggleButton
  },
  props: {
    tier: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      isUnlocked: false,
      multiplier: new Decimal(0),
      amount: new Decimal(0),
      bought: 0,
      rateOfChange: new Decimal(0),
      cost: new Decimal(0),
      isAffordable: false,
      isAutobuyerOn: false,
    };
  },
  computed: {
    name() {
      return `${["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"][this.tier - 1]} FD`;
    },
    unlockText() {
      return `Unlocked by Flux Boost ${formatInt(this.tier - 4)}`;
    }
  },
  watch: {
    isAutobuyerOn(newValue) {
      FluxDimension(this.tier).isAutobuyerOn = newValue;
    }
  },
  methods: {
    update() {
      const dim = FluxDimension(this.tier);
      this.isUnlocked = dim.isUnlocked;
      this.multiplier.copyFrom(dim.multiplier);
      this.amount.copyFrom(dim.amount);
      this.bought = dim.bought;
      this.rateOfChange.copyFrom(dim.rateOfChange);
      this.cost.copyFrom(dim.cost);
      this.isAffordable = dim.isAffordable;
      this.isAutobuyerOn = dim.isAutobuyerOn;
    },
    buy() {
      FluxDimension(this.tier).buy();
    }
  }
};
</script>

<template>
  <div
    class="c-dimension-row l-dimension-row-flux-dim l-dimension-single-row"
    :class="{ 'c-flux-dim-row--locked': !isUnlocked }"
  >
    <GenericDimensionRowText
      v-if="isUnlocked"
      :tier="tier"
      :name="name"
      :multiplier-text="formatX(multiplier, 2, 2)"
      :amount-text="format(amount, 2)"
      :rate="rateOfChange"
    />
    <div
      v-else
      class="c-flux-dim-row__locked-name"
    >
      {{ name }}
    </div>
    <div class="l-dim-row-multi-button-container">
      <PrimaryButton
        :enabled="isAffordable"
        class="o-primary-btn--buy-td o-primary-btn o-primary-btn--new o-primary-btn--buy-dim"
        @click="buy"
      >
        <template v-if="isUnlocked">
          Cost: {{ format(cost, 2) }} DT
        </template>
        <template v-else>
          {{ unlockText }}
        </template>
      </PrimaryButton>
      <PrimaryToggleButton
        v-if="isUnlocked"
        v-model="isAutobuyerOn"
        class="o-primary-btn--buy-td-auto"
        label="Auto:"
      />
    </div>
  </div>
</template>

<style scoped>
.l-dimension-row-flux-dim:nth-child(even) {
  background-color: rgba(100, 221, 23, 0.14);
}

.c-flux-dim-row--locked {
  opacity: 0.5;
}

.c-flux-dim-row__locked-name {
  font-size: 1.8rem;
  font-weight: bold;
  text-align: left;
  white-space: nowrap;
  flex: 1;
  padding-left: 1rem;
}
</style>
