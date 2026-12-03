import { DC } from "./constants";

// Nexus: this mod's replacement for Reality (placeholder name).
// It unlocks at the same point as Reality (the Reality study plus 1e4000 EP),
// and Nexus Point gain uses the same formula as Reality Machines, with no
// multipliers and without the pre-Reality EP softcap.
export const Nexus = {
  get pointCap() { return DC.E1000; },

  get isAvailable() {
    return isRealityAvailable();
  },

  get gainedPoints() {
    const log10FinalEP = player.records.thisReality.maxEP.plus(gainedEternityPoints()).log10();
    let gain = DC.E3.pow(log10FinalEP / 4000 - 1);
    // Same as Reality Machines: increase base gain if it is below 10
    if (gain.gte(1) && gain.lt(10)) gain = new Decimal(27 / 4000 * log10FinalEP - 26);
    return gain.floor().clampMax(this.pointCap);
  },

  // EP required to have a total gain of the given amount (inverse of gainedPoints)
  epRequiredFor(points) {
    const amount = new Decimal(points);
    if (amount.lte(1)) return DC.E4000;
    if (amount.lte(10)) return Decimal.pow10(4000 / 27 * (amount.toNumber() + 26));
    return Decimal.pow10(4000 * (amount.log10() / 3 + 1));
  },

  request() {
    if (!this.isAvailable) return;
    if (GameEnd.creditsEverClosed) return;
    this.reset();
  },

  reset() {
    if (!this.isAvailable) return;
    const gained = this.gainedPoints;
    Currency.nexusPoints.add(gained);
    player.nexus.count++;
    // Reuse Reality's reset of everything up to and including Eternity, without giving any Reality
    // rewards. Achievements are kept.
    finishProcessReality({
      reset: true,
      glyphUndo: false,
      restoreCelestialState: false,
      keepAchievements: true,
    });
  },
};
