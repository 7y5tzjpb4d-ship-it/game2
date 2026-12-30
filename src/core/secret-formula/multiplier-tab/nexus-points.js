import { DC } from "../../constants";

import { MultiplierTabIcons } from "./icons";

// Nexus Points before the Flux multiplier (same formula as Nexus.baseGainedPoints)
function baseNP() {
  const log10FinalEP = player.records.thisReality.maxEP.plus(gainedEternityPoints()).log10();
  let gain = DC.E3.pow(log10FinalEP / 4000 - 1);
  if (gain.gte(1) && gain.lt(10)) gain = new Decimal(27 / 4000 * log10FinalEP - 26);
  return gain;
}

// See index.js for documentation
export const NP = {
  total: {
    name: "Total NP Gained on Nexus",
    displayOverride: () => (Nexus.isAvailable ? format(Nexus.gainedPoints, 2) : "Cannot enter the Nexus"),
    multValue: () => (Nexus.isAvailable ? Nexus.gainedPoints.clampMin(1) : 1),
    isActive: () => player.nexus.count > 0 || Nexus.isAvailable,
    overlay: ["<i class='fas fa-circle-nodes' />"],
  },
  base: {
    name: "Base Nexus Points",
    isBase: true,
    multValue: () => baseNP().clampMin(1),
    isActive: () => Nexus.isAvailable,
    icon: MultiplierTabIcons.CONVERT_FROM("EP"),
  },
  flux: {
    name: "Flux",
    multValue: () => FluxDimensions.npMultiplier,
    isActive: () => Nexus.isAvailable && FluxDimensions.isUnlocked,
    icon: MultiplierTabIcons.FLUX,
  },
  deep: {
    name: "Deep Studies",
    multValue: () => DeepStudies.npMultiplier,
    isActive: () => Nexus.isAvailable && DeepStudies.npMultiplier.gt(1),
    icon: MultiplierTabIcons.DEEP_STUDY,
  },
  trials: {
    name: "Nexus Trials",
    multValue: () => NexusTrials.npMultiplier,
    isActive: () => Nexus.isAvailable && NexusTrials.npMultiplier > 1,
    icon: MultiplierTabIcons.NEXUS_TRIAL,
  },
};
