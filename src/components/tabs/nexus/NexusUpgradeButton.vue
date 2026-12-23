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
      perLevel: [],
      totals: [],
    };
  },
  computed: {
    // Costs of 4 digits or more are shown in scientific notation (e.g. 2.19e3)
    costText() {
      const cost = new Decimal(this.cost);
      if (cost.lt(1000)) return quantifyInt("Nexus Point", cost);
      return `${cost.toExponential(2).replace("+", "")} Nexus Points`;
    },
    config() {
      return this.upgrade.config;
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
    },
    typeClass() {
      return `c-nexus-upgrade__name--${this.config.id}`;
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
      const effects = this.config.glyphEffects;
      this.perLevel = effects.map(id => NexusUpgrade.glyphEffectText(id, true));
      this.totals = upgrade.isBought ? effects.map(id => NexusUpgrade.glyphEffectText(id, false)) : [];
    }
  }
};
</script>

<template>
  <button
    :class="classObject"
    @click="upgrade.purchase()"
  >
    <div :class="['c-nexus-upgrade__name', typeClass]">
      {{ config.name }}
    </div>
    <div class="c-nexus-upgrade__effects">
      <div>Each level:</div>
      <div
        v-for="(line, i) in perLevel"
        :key="'p' + i"
      >
        {{ line }}
      </div>
    </div>
    <div>Level {{ levelText }}</div>
    <div
      v-if="totals.length"
      class="c-nexus-upgrade__effects"
    >
      <div>Total:</div>
      <div
        v-for="(line, i) in totals"
        :key="'t' + i"
      >
        {{ line }}
      </div>
    </div>
    <div v-if="isMaxed">
      Maxed
    </div>
    <div v-else-if="!isUnlocked">
      {{ config.lockedText ? config.lockedText() : "Locked" }}
    </div>
    <div v-else>
      Cost: {{ costText }}
    </div>
  </button>
</template>

<style scoped>
.c-nexus-upgrade {
  display: flex;
  flex-direction: column;
  width: 28rem;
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

/* Same colors as the Glyph types */
.c-nexus-upgrade__name--power { color: #22aa48; }
.c-nexus-upgrade__name--infinity { color: #b67f33; }
.c-nexus-upgrade__name--replication { color: #03a9f4; }
.c-nexus-upgrade__name--time { color: #b241e3; }
.c-nexus-upgrade__name--dilation { color: #64dd17; }

.c-nexus-upgrade__effects {
  font-size: 1rem;
  line-height: 1.3;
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
