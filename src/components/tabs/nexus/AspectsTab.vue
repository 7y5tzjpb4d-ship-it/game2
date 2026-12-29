<script>
const ASPECT_CLASSES = ["matter", "time", "space"];

export default {
  name: "AspectsTab",
  data() {
    return {
      energy: [new Decimal(0), new Decimal(0), new Decimal(0)],
      weights: [1, 1, 1],
      shares: [0, 0, 0],
      currencies: [new Decimal(0), new Decimal(0), new Decimal(0)],
      rates: [new Decimal(0), new Decimal(0), new Decimal(0)],
      levels: Array.repeat(0, 9),
      costs: Array.range(0, 9).map(() => new Decimal(0)),
      affordable: Array.repeat(false, 9),
      autobuyerUnlocked: false,
      autobuyers: [false, false, false],
      presets: [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
      showPresets: false,
    };
  },
  computed: {
    aspectNames: () => ASPECT_NAMES,
    aspectClasses: () => ASPECT_CLASSES,
    bonds: () => Bond.all,
    maxWeight: () => ASPECT_CONFIG.maxWeight,
    costMult: () => ASPECT_CONFIG.costMult,
    costMultPastSoftcap: () => ASPECT_CONFIG.costMultPastSoftcap,
    costSoftcapLevel: () => ASPECT_CONFIG.costSoftcapLevel,
    // Line widths of the triangle follow each Bond's production
    lineWidths() {
      const max = this.rates.map(r => r.toNumber()).max();
      return this.rates.map(r => (max > 0 ? 1.5 + 4.5 * r.toNumber() / max : 1.5));
    },
  },
  methods: {
    update() {
      for (let i = 0; i < 3; i++) {
        this.energy[i].copyFrom(Aspects.energy(i));
        this.currencies[i].copyFrom(Bond(i).currency);
        this.rates[i].copyFrom(Bond(i).productionPerSecond.times(getGameSpeedupForDisplay()));
      }
      this.weights = [...player.nexus.aspects.weights];
      this.shares = [0, 1, 2].map(i => Aspects.share(i));
      for (const upgrade of BondUpgrade.all) {
        this.$set(this.levels, upgrade.id, upgrade.level);
        this.costs[upgrade.id].copyFrom(upgrade.cost);
        this.$set(this.affordable, upgrade.id, upgrade.isAffordable);
      }
      this.autobuyerUnlocked = Aspects.isAutobuyerUnlocked;
      this.autobuyers = Bond.all.map(b => b.isAutobuyerOn);
      this.presets = player.nexus.aspects.presets.map(p => [...p]);
    },
    changeWeight(index, delta) {
      Aspects.setWeight(index, this.weights[index] + delta);
    },
    bondClass(bond) {
      return `c-aspects__bond--${ASPECT_CLASSES[bond.config.aspects[0]]}`;
    },
    upgradeEffect(upgrade) {
      return upgrade.config.formatEffect(upgrade.config.effect(this.levels[upgrade.id]));
    },
    buyUpgrade(upgrade) {
      upgrade.purchase();
    },
    toggleAutobuyer(bond) {
      bond.isAutobuyerOn = !bond.isAutobuyerOn;
    },
    presetText(preset) {
      const total = preset.sum();
      return preset.map(w => (total === 0 ? "0%" : formatPercents(w / total))).join(" : ");
    },
    savePreset(index) {
      Aspects.savePreset(index);
    },
    loadPreset(index) {
      Aspects.loadPreset(index);
    },
  }
};
</script>

<template>
  <div class="c-aspects">
    <div class="c-aspects__title">
      Aspects
    </div>
    <div class="c-aspects__note">
      Each Nexus also gives you Aspect Energy equal to the Nexus Points gained, split between the three Aspects
      by their weights. Nexus Points are not spent, and Energy is never used up.
    </div>
    <div class="c-aspects__cards">
      <div
        v-for="(name, i) in aspectNames"
        :key="name"
        class="c-aspects__card"
        :class="`c-aspects--${aspectClasses[i]}`"
      >
        <b>{{ name }}</b>
        <div>{{ format(energy[i], 2, 2) }}</div>
        <div class="c-aspects__share">
          {{ formatPercents(shares[i]) }}
        </div>
        <div class="c-aspects__weight">
          <button
            class="c-aspects__weight-btn"
            :disabled="weights[i] <= 0"
            @click="changeWeight(i, -1)"
          >
            -
          </button>
          <span>{{ formatInt(weights[i]) }}</span>
          <button
            class="c-aspects__weight-btn"
            :disabled="weights[i] >= maxWeight"
            @click="changeWeight(i, 1)"
          >
            +
          </button>
        </div>
      </div>
    </div>
    <div class="c-aspects__note">
      Weights go from {{ formatInt(0) }} to {{ formatInt(maxWeight) }}; a change applies from the next Nexus.
    </div>
    <svg
      class="c-aspects__triangle"
      width="300"
      height="190"
      viewBox="0 0 300 190"
    >
      <line
        x1="150"
        y1="22"
        x2="40"
        y2="165"
        class="c-aspects__line--matter"
        :stroke-width="lineWidths[0]"
      />
      <line
        x1="40"
        y1="165"
        x2="260"
        y2="165"
        class="c-aspects__line--time"
        :stroke-width="lineWidths[1]"
      />
      <line
        x1="150"
        y1="22"
        x2="260"
        y2="165"
        class="c-aspects__line--space"
        :stroke-width="lineWidths[2]"
      />
      <g
        v-for="(pos, i) in [[150, 22], [40, 165], [260, 165]]"
        :key="i"
        :class="`c-aspects__node--${aspectClasses[i]}`"
      >
        <circle
          :cx="pos[0]"
          :cy="pos[1]"
          r="16"
        />
        <text
          :x="pos[0]"
          :y="pos[1] + 6"
        >{{ aspectNames[i][0] }}</text>
      </g>
      <text
        x="58"
        y="88"
        class="c-aspects__label"
      >Momentum</text>
      <text
        x="58"
        y="102"
        class="c-aspects__label"
      >{{ format(rates[0], 2, 2) }}/s</text>
      <text
        x="150"
        y="152"
        class="c-aspects__label"
      >Continuum {{ format(rates[1], 2, 2) }}/s</text>
      <text
        x="244"
        y="88"
        class="c-aspects__label"
      >Gravity</text>
      <text
        x="244"
        y="102"
        class="c-aspects__label"
      >{{ format(rates[2], 2, 2) }}/s</text>
    </svg>
    <div class="c-aspects__note">
      A Bond produces its currency every second from the Energy of the two Aspects it joins.
      Two strong Aspects make one strong Bond; three balanced ones feed all three.
    </div>
    <div
      v-for="bond in bonds"
      :key="bond.id"
      class="c-aspects__bond"
      :class="bondClass(bond)"
    >
      <div class="c-aspects__bond-title">
        <span :class="`c-aspects__text--${aspectClasses[bond.config.aspects[0]]}`">{{ bond.aspectNames[0] }}</span>
        +
        <span :class="`c-aspects__text--${aspectClasses[bond.config.aspects[1]]}`">{{ bond.aspectNames[1] }}</span>:
        {{ bond.name }}
      </div>
      <div>
        You have <b>{{ format(currencies[bond.id], 2, 2) }}</b> {{ bond.name }}
        (+{{ format(rates[bond.id], 2, 2) }}/s)
      </div>
      <div class="c-aspects__upgrades">
        <button
          v-for="upgrade in bond.upgrades"
          :key="upgrade.id"
          class="c-aspects__upgrade"
          :class="{ 'c-aspects__upgrade--available': affordable[upgrade.id] }"
          @click="buyUpgrade(upgrade)"
        >
          <b>{{ upgrade.name }}</b>
          <div>{{ upgrade.config.description() }}</div>
          <div class="c-aspects__upgrade-effect">
            {{ upgradeEffect(upgrade) }}
          </div>
          <div>Level {{ formatInt(levels[upgrade.id]) }}</div>
          <div>Cost: {{ format(costs[upgrade.id], 2, 2) }}</div>
        </button>
      </div>
      <button
        v-if="autobuyerUnlocked"
        class="c-aspects__toggle"
        @click="toggleAutobuyer(bond)"
      >
        Autobuyer: {{ autobuyers[bond.id] ? "ON" : "OFF" }}
      </button>
    </div>
    <div class="c-aspects__note">
      Each level multiplies an upgrade's cost by {{ formatInt(costMult) }}
      ({{ formatInt(costMultPastSoftcap) }} from level {{ formatInt(costSoftcapLevel) }} on).
      <span v-if="!autobuyerUnlocked">Achievement {{ formatInt(174) }} unlocks an autobuyer for each Bond.</span>
    </div>
    <button
      class="c-aspects__toggle"
      @click="showPresets = !showPresets"
    >
      Weight presets {{ showPresets ? "▲" : "▼" }}
    </button>
    <div
      v-if="showPresets"
      class="c-aspects__presets"
    >
      <div
        v-for="(preset, i) in presets"
        :key="i"
        class="c-aspects__preset"
      >
        <span>{{ formatInt(i + 1) }}: {{ presetText(preset) }}</span>
        <button
          class="c-aspects__toggle"
          @click="savePreset(i)"
        >
          Save
        </button>
        <button
          class="c-aspects__toggle"
          @click="loadPreset(i)"
        >
          Load
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.c-aspects {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  width: 90rem;
  max-width: 98%;
  margin: 1rem auto;
  font-size: 1.25rem;
  text-align: center;
}

.c-aspects__title {
  font-size: 1.8rem;
  font-weight: bold;
  color: var(--color-aspect);
}

.c-aspects__note {
  font-size: 1.1rem;
  opacity: 0.85;
}

.c-aspects__cards {
  display: flex;
  gap: 0.6rem;
  width: 100%;
}

.c-aspects__card {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.6rem 0.3rem;
  border: 0.2rem solid;
  border-radius: var(--var-border-radius, 0.6rem);
}

.c-aspects__share {
  font-size: 1.6rem;
  font-weight: bold;
}

.c-aspects__weight {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
}

.c-aspects__weight-btn {
  width: 3.5rem;
  height: 2.6rem;
  font-family: Typewriter, serif;
  font-size: 1.4rem;
  color: inherit;
  background: var(--color-base);
  border: 0.15rem solid;
  border-radius: 0.3rem;
  cursor: pointer;
}

.c-aspects__weight-btn:disabled {
  opacity: 0.4;
  cursor: default;
}

.c-aspects--matter,
.c-aspects__text--matter {
  color: var(--color-aspect-matter);
  border-color: var(--color-aspect-matter);
}

.c-aspects--time,
.c-aspects__text--time {
  color: var(--color-aspect-time);
  border-color: var(--color-aspect-time);
}

.c-aspects--space,
.c-aspects__text--space {
  color: var(--color-aspect-space);
  border-color: var(--color-aspect-space);
}

.c-aspects__line--matter { stroke: var(--color-aspect-matter); }
.c-aspects__line--time { stroke: var(--color-aspect-time); }
.c-aspects__line--space { stroke: var(--color-aspect-space); }

.c-aspects__node--matter { --node-color: var(--color-aspect-matter); }
.c-aspects__node--time { --node-color: var(--color-aspect-time); }
.c-aspects__node--space { --node-color: var(--color-aspect-space); }

.c-aspects__triangle circle {
  fill: var(--color-base);
  stroke: var(--node-color);
  stroke-width: 3;
}

.c-aspects__triangle g text {
  font-size: 16px;
  font-weight: bold;
  fill: var(--node-color);
  text-anchor: middle;
}

.c-aspects__label {
  font-size: 12px;
  fill: var(--color-text);
  text-anchor: middle;
}

.c-aspects__bond {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  width: 100%;
  padding: 0.6rem;
  border: 0.2rem solid var(--bond-color);
  border-radius: var(--var-border-radius, 0.6rem);
}

.c-aspects__bond--matter { --bond-color: var(--color-aspect-matter); }
.c-aspects__bond--time { --bond-color: var(--color-aspect-time); }
.c-aspects__bond--space { --bond-color: var(--color-aspect-space); }

.c-aspects__bond-title {
  font-size: 1.5rem;
  font-weight: bold;
}

.c-aspects__upgrades {
  display: flex;
  gap: 0.5rem;
  width: 100%;
}

.c-aspects__upgrade {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.5rem 0.3rem;
  font-family: Typewriter, serif;
  font-size: 1.05rem;
  line-height: 1.35;
  color: var(--color-text);
  background: var(--color-base);
  border: 0.15rem solid var(--bond-color);
  border-radius: 0.4rem;
  opacity: 0.6;
  cursor: default;
}

.c-aspects__upgrade--available {
  opacity: 1;
  cursor: pointer;
  box-shadow: 0 0 0.6rem var(--bond-color) inset;
}

.c-aspects__upgrade-effect {
  font-weight: bold;
}

.c-aspects__toggle {
  padding: 0.3rem 0.8rem;
  font-family: Typewriter, serif;
  font-size: 1.1rem;
  color: var(--color-text);
  background: var(--color-base);
  border: 0.15rem solid var(--bond-color, var(--color-aspect));
  border-radius: 0.4rem;
  cursor: pointer;
}

.c-aspects__presets {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.c-aspects__preset {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
</style>
