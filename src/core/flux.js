import { DC } from "./constants";

// Chapter 1 of the Nexus mod: Flux Dimensions.
// Unlocked by buying the Flux Core with Nexus Points. Flux Dimensions are bought with Dilated Time;
// the 1st one produces Flux and each higher one produces the one below it. Flux multiplies Dilated Time,
// Tachyon Particle and Nexus Point gain. Flux, Flux Dimensions and Flux Boosts are kept on Nexus
// (only a Flux Boost resets them), so they keep growing across the short automated Nexus runs.

const FLUX_CORE_COST = DC.E8;
// Flux Boosts needed before every Flux Dimension is unlocked
const TIER_UNLOCK_BOOSTS = 4;

// Balance values (kept in one object so they are easy to tune)
export const FLUX_CONFIG = {
  // Base cost of each tier (log10, in Dilated Time)
  costBaseLog: [31, 32, 33.5, 35, 36.5, 38, 39.5, 41],
  // Cost increase per purchase (log10); it grows by costScalingLog with every purchase
  costIncreaseLog: [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2],
  costScalingLog: 0.15,
  multPerPurchase: 2,
  multPerExtraBoost: 5,
  // Purchases of the gating tier needed for the first Flux Boosts, then +boostReqStep per Boost
  boostRequirements: [5, 5, 6, 7],
  boostReqAfter: 8,
  boostReqStep: 1,
  // Effects: DT x Flux^dtExp (softcap above 10^dtCap), TP x Flux^tpExp (softcap above 10^tpCap),
  // NP x (1 + log10(Flux) / npDiv)
  dtExp: 0.2,
  dtCap: 30,
  tpExp: 0.05,
  tpCap: 10,
  npDiv: 20,
};

function softcapLog(log, cap) {
  return log > cap ? cap + Math.sqrt(cap * (log - cap)) : log;
}

class FluxDimensionState {
  constructor(tier) {
    this.tier = tier;
  }

  get data() {
    return player.nexus.flux.dims[this.tier - 1];
  }

  get amount() {
    return this.data.amount;
  }

  set amount(value) {
    this.data.amount = value;
  }

  get bought() {
    return this.data.bought;
  }

  get isUnlocked() {
    return FluxDimensions.isUnlocked && this.tier <= FluxDimensions.unlockedTiers;
  }

  get cost() {
    const n = this.bought;
    return Decimal.pow10(FLUX_CONFIG.costBaseLog[this.tier - 1] + n * FLUX_CONFIG.costIncreaseLog[this.tier - 1] +
      FLUX_CONFIG.costScalingLog * n * (n - 1) / 2);
  }

  get isAffordable() {
    return this.isUnlocked && Currency.dilatedTime.gte(this.cost);
  }

  get multiplier() {
    return Decimal.pow(FLUX_CONFIG.multPerPurchase, this.bought).times(FluxDimensions.boostMultiplier);
  }

  get productionPerSecond() {
    return this.amount.times(this.multiplier);
  }

  // Growth of this dimension per second, as a fraction of its amount
  get rateOfChange() {
    if (this.tier === 8) return DC.D0;
    const next = FluxDimension(this.tier + 1);
    if (!next.isUnlocked || this.amount.eq(0)) return DC.D0;
    return next.productionPerSecond.div(this.amount);
  }

  get isAutobuyerOn() {
    return this.data.auto;
  }

  set isAutobuyerOn(value) {
    this.data.auto = value;
  }

  buy() {
    if (!this.isAffordable) return false;
    Currency.dilatedTime.subtract(this.cost);
    this.amount = this.amount.plus(1);
    this.data.bought++;
    return true;
  }

  buyMax() {
    let bought = 0;
    while (this.buy()) bought++;
    return bought;
  }
}

const fluxDimensions = Array.range(1, 8).map(tier => new FluxDimensionState(tier));
export const FluxDimension = tier => fluxDimensions[tier - 1];
FluxDimension.all = fluxDimensions;

export const FluxDimensions = {
  get isUnlocked() {
    return player.nexus.flux.unlocked;
  },

  coreCost: FLUX_CORE_COST,

  get canBuyCore() {
    return !this.isUnlocked && Currency.nexusPoints.gte(FLUX_CORE_COST);
  },

  buyCore() {
    if (!this.canBuyCore) return;
    Currency.nexusPoints.subtract(FLUX_CORE_COST);
    player.nexus.flux.unlocked = true;
    EventHub.dispatch(GAME_EVENT.FLUX_CORE_BOUGHT);
  },

  get flux() {
    return player.nexus.flux.amount;
  },

  get boosts() {
    return player.nexus.flux.boosts;
  },

  get unlockedTiers() {
    return Math.min(4 + this.boosts, 8);
  },

  // After every tier is unlocked, each further Flux Boost multiplies all Flux Dimensions
  get boostMultiplier() {
    return Decimal.pow(FLUX_CONFIG.multPerExtraBoost, Math.max(0, this.boosts - TIER_UNLOCK_BOOSTS));
  },

  // The tier and amount of purchases needed for the next Flux Boost
  get boostRequirement() {
    const boosts = this.boosts;
    const tier = Math.min(boosts + 4, 8);
    const amount = boosts < TIER_UNLOCK_BOOSTS
      ? FLUX_CONFIG.boostRequirements[boosts]
      : FLUX_CONFIG.boostReqAfter + FLUX_CONFIG.boostReqStep * (boosts - TIER_UNLOCK_BOOSTS);
    return { tier, amount };
  },

  get canBoost() {
    if (!this.isUnlocked) return false;
    const req = this.boostRequirement;
    return FluxDimension(req.tier).bought >= req.amount;
  },

  boost() {
    if (!this.canBoost) return;
    player.nexus.flux.boosts++;
    this.resetDimensions();
    EventHub.dispatch(GAME_EVENT.FLUX_BOOST_AFTER);
  },

  resetDimensions() {
    player.nexus.flux.amount = DC.D0;
    for (const dim of FluxDimension.all) {
      dim.amount = DC.D0;
      dim.data.bought = 0;
    }
  },

  get fluxPerSecond() {
    return FluxDimension(1).isUnlocked ? FluxDimension(1).productionPerSecond : DC.D0;
  },

  get dtMultiplier() {
    if (!this.isUnlocked) return DC.D1;
    return Decimal.pow10(softcapLog(this.flux.plus(1).log10() * FLUX_CONFIG.dtExp, FLUX_CONFIG.dtCap));
  },

  get tpMultiplier() {
    if (!this.isUnlocked) return DC.D1;
    return Decimal.pow10(softcapLog(this.flux.plus(1).log10() * FLUX_CONFIG.tpExp, FLUX_CONFIG.tpCap));
  },

  get npMultiplier() {
    if (!this.isUnlocked) return 1;
    return 1 + this.flux.plus(1).log10() / FLUX_CONFIG.npDiv;
  },

  get anyAutobuyerOn() {
    return FluxDimension.all.some(d => d.isAutobuyerOn);
  },

  toggleAllAutobuyers() {
    const newState = !this.anyAutobuyerOn;
    for (const dim of FluxDimension.all) dim.isAutobuyerOn = newState;
  },

  maxAll() {
    for (let tier = this.unlockedTiers; tier >= 1; tier--) FluxDimension(tier).buyMax();
  },

  autobuyerTick() {
    if (!player.auto.autobuyersOn) return;
    for (let tier = this.unlockedTiers; tier >= 1; tier--) {
      const dim = FluxDimension(tier);
      if (dim.isAutobuyerOn) dim.buyMax();
    }
    if (player.nexus.flux.autoBoost && this.canBoost) this.boost();
  },

  tick(diff) {
    if (!this.isUnlocked) return;
    this.autobuyerTick();
    const seconds = diff / 1000;
    const flux = player.nexus.flux;
    flux.amount = flux.amount.plus(this.fluxPerSecond.times(seconds));
    for (let tier = 2; tier <= this.unlockedTiers; tier++) {
      const dim = FluxDimension(tier);
      const lower = FluxDimension(tier - 1);
      lower.amount = lower.amount.plus(dim.productionPerSecond.times(seconds));
    }
  },
};
