import { DC } from "../../constants";

import { MultiplierTabIcons } from "./icons";

// Flux Dimensions which are unlocked and currently have any amount
function producingFD() {
  return FluxDimension.all.filter(fd => fd.tier <= FluxDimensions.unlockedTiers && fd.amount.gt(0));
}

function productOver(dims, fn) {
  return dims.map(fn).reduce((x, y) => x.times(y), DC.D1);
}

// See index.js for documentation
export const FD = {
  total: {
    name: dim => (dim ? `FD ${dim} Multiplier` : "Flux Dimension multipliers"),
    displayOverride: dim => (dim
      ? formatX(FluxDimension(dim).multiplier, 2, 2)
      : `${format(FluxDimensions.fluxPerSecond.times(getGameSpeedupForDisplay()), 2, 2)} Flux/sec`),
    multValue: dim => (dim ? FluxDimension(dim).multiplier : productOver(producingFD(), fd => fd.multiplier)),
    isActive: dim => FluxDimensions.isUnlocked && (!dim || dim <= FluxDimensions.unlockedTiers),
    overlay: ["Φ"],
    icon: dim => MultiplierTabIcons.FLUX_DIMENSION(dim),
  },
  purchase: {
    name: dim => (dim ? `Purchased FD ${dim}` : "Purchases"),
    multValue: dim => (dim
      ? Decimal.pow(FLUX_CONFIG.multPerPurchase, FluxDimension(dim).bought)
      : productOver(producingFD(), fd => Decimal.pow(FLUX_CONFIG.multPerPurchase, fd.bought))),
    isActive: dim => FluxDimensions.isUnlocked && (!dim || dim <= FluxDimensions.unlockedTiers),
    icon: dim => MultiplierTabIcons.FLUX_PURCHASE(dim),
  },
  boost: {
    name: "Flux Boosts",
    multValue: dim => Decimal.pow(FluxDimensions.boostMultiplier, dim ? 1 : producingFD().length),
    isActive: dim => FluxDimensions.isUnlocked && FluxDimensions.boostMultiplier.gt(1) &&
      (!dim || dim <= FluxDimensions.unlockedTiers),
    icon: MultiplierTabIcons.FLUX,
  },
  bonds: {
    name: "Bond Upgrade - Heavy Flux",
    multValue: dim => Decimal.pow(BondUpgrade.heavyFlux.effectValue, dim ? 1 : producingFD().length),
    isActive: dim => Aspects.isUnlocked && BondUpgrade.heavyFlux.level > 0 &&
      (!dim || dim <= FluxDimensions.unlockedTiers),
    icon: MultiplierTabIcons.BOND,
  },
  deep: {
    name: "Deep Study - Dilated Flux",
    multValue: dim => Decimal.pow(DeepStudies.fluxDimensionMultiplier, dim ? 1 : producingFD().length),
    isActive: dim => DeepStudy.T2.isEffectActive && (!dim || dim <= FluxDimensions.unlockedTiers),
    icon: MultiplierTabIcons.DEEP_STUDY,
  },
};
