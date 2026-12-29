<script>
export default {
  name: "DeepStudyButton",
  props: {
    study: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isBought: false,
      canBeBought: false,
      isReachable: false,
      effectText: "",
    };
  },
  computed: {
    config() {
      return this.study.config;
    },
    classObject() {
      return {
        "o-deep-study": true,
        "l-time-study": true,
        "o-deep-study--bought": this.isBought,
        "o-deep-study--available": !this.isBought && this.canBeBought,
        "o-deep-study--reachable": !this.isBought && !this.canBeBought && this.isReachable,
        "o-deep-study--unavailable": !this.isBought && !this.canBeBought && !this.isReachable,
      };
    },
    description() {
      return this.config.description();
    },
  },
  methods: {
    update() {
      this.isBought = this.study.isBought;
      this.canBeBought = this.study.canBeBought;
      this.isReachable = this.study.isReachable;
      this.effectText = this.config.formatEffect ? this.config.formatEffect(this.study.effectValue) : "";
    },
    purchase() {
      this.study.purchase();
    }
  }
};
</script>

<template>
  <button
    :class="classObject"
    @click="purchase"
  >
    <div class="o-deep-study__name">
      {{ study.name }}
    </div>
    <div>{{ description }}</div>
    <div v-if="effectText">
      {{ effectText }}
    </div>
    <div v-if="!isBought">
      Cost: {{ format(study.cost) }} TT · Depth {{ formatInt(study.depth) }}
    </div>
  </button>
</template>

<style scoped>
.o-deep-study {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 18rem;
  height: 10rem;
  font-family: Typewriter, serif;
  font-size: 1rem;
  font-weight: bold;
  color: var(--color-text);
  background-color: black;
  border: 0.2rem solid var(--color-deep);
  border-radius: var(--var-border-radius, 0.4rem);
  transition-duration: 0.2s;
  padding: 0.3rem;
}

.o-deep-study__name {
  font-size: 1.15rem;
  margin-bottom: 0.2rem;
}

.o-deep-study--bought {
  color: white;
  background-color: var(--color-deep-owned);
  border-color: #9fa8da;
}

.o-deep-study--available {
  color: #c5cae9;
  box-shadow: 0 0 0.8rem var(--color-deep);
  cursor: pointer;
}

.o-deep-study--available:hover {
  color: black;
  background-color: #9fa8da;
}

.o-deep-study--reachable {
  color: #c5cae9;
  opacity: 0.75;
}

.o-deep-study--unavailable {
  color: #9e9e9e;
  background-color: #1b1b2a;
  border-color: #3f3f6a;
  opacity: 0.7;
}
</style>
