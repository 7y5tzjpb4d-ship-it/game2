<script>
import DeepStudyButton from "./DeepStudyButton";

// Deep Studies, drawn under the Time Study tree with the same button size and spacing
const ITEM_WIDTH = 18;
const ITEM_HEIGHT = 10;
const COLUMN_SPACING = 3;
const ROW_SPACING = 4;

export default {
  name: "DeepStudiesSection",
  components: {
    DeepStudyButton
  },
  props: {
    treeWidth: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      usedDepth: 0,
      maxDepth: 0,
      depthCost: new Decimal(0),
      canBuyDepth: false,
      isDepthMaxed: false,
      respec: false,
    };
  },
  computed: {
    studies: () => DeepStudy.all,
    width() {
      return Math.max(this.treeWidth, 3 * ITEM_WIDTH + 2 * COLUMN_SPACING);
    },
    height() {
      return 4 * ITEM_HEIGHT + 3 * ROW_SPACING;
    },
    positions() {
      const rowWidth = 3 * ITEM_WIDTH + 2 * COLUMN_SPACING;
      const left = (this.width - rowWidth) / 2;
      const out = {};
      for (const study of this.studies) {
        out[study.id] = {
          left: left + study.config.column * (ITEM_WIDTH + COLUMN_SPACING),
          top: (study.tier - 1) * (ITEM_HEIGHT + ROW_SPACING),
        };
      }
      return out;
    },
    connections() {
      const pairs = [["M1", "M2"], ["T1", "T2"], ["S1", "S2"], ["M2", "M3"], ["T2", "T3"], ["S2", "S3"],
        ["M3", "Abyss"], ["T3", "Abyss"], ["S3", "Abyss"]];
      return pairs.map(([from, to]) => {
        const a = this.positions[from];
        const b = this.positions[to];
        return {
          key: `${from}-${to}`,
          from,
          to,
          x1: a.left + ITEM_WIDTH / 2,
          y1: a.top + ITEM_HEIGHT / 2,
          x2: b.left + ITEM_WIDTH / 2,
          y2: b.top + ITEM_HEIGHT / 2,
        };
      });
    },
    sizeStyle() {
      return {
        width: `${this.width}rem`,
        height: `${this.height}rem`,
      };
    },
    respecClass() {
      return {
        "c-deep-studies__button": true,
        "c-deep-studies__button--active": this.respec,
      };
    },
  },
  methods: {
    update() {
      this.usedDepth = DeepStudies.usedDepth;
      this.maxDepth = DeepStudies.maxDepth;
      this.depthCost.copyFrom(DeepStudies.depthCost);
      this.canBuyDepth = DeepStudies.canBuyDepth;
      this.isDepthMaxed = DeepStudies.isDepthMaxed;
      this.respec = DeepStudies.respec;
    },
    buyDepth() {
      DeepStudies.buyDepth();
    },
    toggleRespec() {
      DeepStudies.respec = !DeepStudies.respec;
    },
    isLineBought(connection) {
      return DeepStudy(connection.from).isBought && DeepStudy(connection.to).isBought;
    },
    styleOf(study) {
      const position = this.positions[study.id];
      return {
        top: `${position.top}rem`,
        left: `${position.left}rem`,
      };
    },
  }
};
</script>

<template>
  <div class="c-deep-studies">
    <div class="c-deep-studies__title">
      Deep Studies
    </div>
    <div class="c-deep-studies__info">
      Depth: <span class="c-deep-studies__accent">{{ formatInt(usedDepth) }} / {{ formatInt(maxDepth) }}</span> used.
      Each study needs the Depth shown on it. Only one study of the third row can be held at a time.
    </div>
    <button
      class="c-deep-studies__button"
      :class="{ 'c-deep-studies__button--available': canBuyDepth }"
      @click="buyDepth"
    >
      <template v-if="isDepthMaxed">
        Depth is at its maximum
      </template>
      <template v-else>
        Depth +{{ formatInt(1) }}
        <br>
        Cost: {{ format(depthCost, 2) }} Nexus Points
      </template>
    </button>
    <div
      class="l-deep-studies__tree"
      :style="sizeStyle"
    >
      <DeepStudyButton
        v-for="study in studies"
        :key="study.id"
        :study="study"
        :style="styleOf(study)"
      />
      <svg
        class="l-deep-studies__lines"
        :style="sizeStyle"
      >
        <line
          v-for="line in connections"
          :key="line.key"
          :x1="`${line.x1 / width * 100}%`"
          :y1="`${line.y1 / height * 100}%`"
          :x2="`${line.x2 / width * 100}%`"
          :y2="`${line.y2 / height * 100}%`"
          class="c-deep-studies__line"
          :class="{ 'c-deep-studies__line--bought': isLineBought(line) }"
        />
      </svg>
    </div>
    <button
      :class="respecClass"
      @click="toggleRespec"
    >
      Respec Deep Studies on next Nexus: {{ respec ? "ON" : "OFF" }}
    </button>
    <div class="c-deep-studies__info">
      A respec refunds all Time Theorems spent on Deep Studies. Depth is kept.
      Time Study presets also save and load Deep Studies.
    </div>
  </div>
</template>

<style scoped>
.c-deep-studies {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-bottom: 12.5rem;
  font-family: Typewriter, serif;
  color: var(--color-text);
}

.c-deep-studies__title {
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-deep);
}

.c-deep-studies__info {
  max-width: 60rem;
  font-size: 1.2rem;
  text-align: center;
}

.c-deep-studies__accent {
  font-weight: bold;
  color: var(--color-deep);
}

.c-deep-studies__button {
  min-width: 22rem;
  font-family: Typewriter, serif;
  font-size: 1.2rem;
  color: var(--color-text);
  background-color: var(--color-base);
  border: 0.2rem solid var(--color-deep);
  border-radius: var(--var-border-radius, 0.5rem);
  padding: 0.5rem 1rem;
  opacity: 0.7;
}

.c-deep-studies__button--available,
.c-deep-studies__button--active {
  box-shadow: 0 0 0.8rem var(--color-deep);
  cursor: pointer;
  opacity: 1;
}

.c-deep-studies__button--active {
  color: black;
  background-color: var(--color-deep);
}

.l-deep-studies__tree {
  position: relative;
  margin: 1rem 0;
}

.l-deep-studies__lines {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
}

.c-deep-studies__line {
  stroke: #555577;
  stroke-width: 0.5rem;
}

.c-deep-studies__line--bought {
  stroke: var(--color-deep);
}
</style>
