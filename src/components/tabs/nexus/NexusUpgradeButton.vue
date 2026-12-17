<script>
export default {
  name: "NexusUpgradeButton",
  props: {
    upgrade: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      level: 0,
      isMaxed: false,
      isAffordable: false,
      isUnlocked: true,
      cost: 0,
      effectText: "",
    };
  },
  computed: {
    config() {
      return this.upgrade.config;
    },
    description() {
      return this.config.description();
    },
    classObject() {
      return {
        "c-nexus-upgrade": true,
        "c-nexus-upgrade--bought": this.isMaxed,
        "c-nexus-upgrade--available": !this.isMaxed && this.isAffordable,
        "c-nexus-upgrade--unavailable": !this.isMaxed && !this.isAffordable,
        "c-nexus-upgrade--locked": !this.isUnlocked,
      };
    },
    levelText() {
      const max = this.upgrade.maxLevel;
      return Number.isFinite(max) ? `${formatInt(this.level)}/${formatInt(max)}` : formatInt(this.level);
    }
  },
  methods: {
    update() {
      const upgrade = this.upgrade;
      this.level = upgrade.level;
      this.isMaxed = upgrade.isMaxed;
      this.isAffordable = upgrade.isAffordable;
      this.isUnlocked = upgrade.isUnlocked;
      this.cost = upgrade.cost;
      this.effectText = upgrade.isRepeatable ? this.config.formatEffect(upgrade.effectValue) : "";
    }
  }
};
</script>

<template>
  <button
    :class="classObject"
    @click="upgrade.purchase()"
  >
    <div class="c-nexus-upgrade__name">
      {{ config.name }}
    </div>
    <div>{{ description }}</div>
    <div v-if="upgrade.isRepeatable">
      Level {{ levelText }} (currently {{ effectText }})
    </div>
    <div v-if="isMaxed">
      {{ upgrade.isRepeatable ? "Maxed" : "Bought" }}
    </div>
    <div v-else-if="!isUnlocked">
      {{ config.lockedText ? config.lockedText() : "Locked" }}
    </div>
    <div v-else>
      Cost: {{ quantifyInt("Nexus Point", cost) }}
    </div>
  </button>
</template>

<style scoped>
.c-nexus-upgrade {
  display: flex;
  flex-direction: column;
  width: 22rem;
  min-height: 12rem;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  font-family: Typewriter, serif;
  font-size: 1.1rem;
  color: var(--color-text);
  background-color: var(--color-base);
  border: 0.2rem solid var(--color-reality);
  border-radius: var(--var-border-radius, 0.5rem);
  margin: 0.5rem;
  padding: 0.8rem;
  transition-duration: 0.2s;
  cursor: pointer;
}

.c-nexus-upgrade__name {
  font-size: 1.3rem;
  font-weight: bold;
}

.c-nexus-upgrade--available:hover {
  color: black;
  background-color: var(--color-reality);
}

.c-nexus-upgrade--bought {
  color: black;
  background-color: var(--color-reality);
  cursor: default;
}

.c-nexus-upgrade--locked {
  opacity: 0.5;
}

.c-nexus-upgrade--unavailable {
  color: var(--color-text);
  border-color: var(--color-bad);
  opacity: 0.8;
  cursor: default;
}
</style>
