<script>
import DeepStudiesSection from "./DeepStudiesSection";

// Deep Studies have their own subtab in the Eternity tab; the Time Theorem shop is shown here too
export default {
  name: "DeepStudiesTab",
  components: {
    DeepStudiesSection
  },
  data() {
    return {
      theorems: new Decimal(0),
    };
  },
  methods: {
    update() {
      this.theorems.copyFrom(Currency.timeTheorems.value);
    },
  }
};
</script>

<template>
  <div class="l-deep-studies-tab">
    <div class="c-deep-studies-tab__theorems">
      You have <span class="c-deep-studies-tab__amount">{{ format(theorems, 2) }}</span> Time Theorems.
    </div>
    <DeepStudiesSection :tree-width="0" />
  </div>
</template>

<style scoped>
.l-deep-studies-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 1rem;
}

.c-deep-studies-tab__theorems {
  margin-bottom: 1rem;
  font-family: Typewriter, serif;
  font-size: 1.4rem;
  color: var(--color-text);
}

.c-deep-studies-tab__amount {
  font-weight: bold;
  color: var(--color-deep);
}
</style>
