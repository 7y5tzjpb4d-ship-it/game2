import { AutobuyerState } from "./autobuyer";

// Rewarded by the 1-minute Nexus Speed Milestone. Buys the Nexus study when it can,
// then enters the Nexus once the Nexus Point gain reaches the target.
export class NexusAutobuyerState extends AutobuyerState {
  get data() {
    return player.auto.nexus;
  }

  get name() {
    return `Nexus`;
  }

  get isUnlocked() {
    return NexusSpeedMilestone.autoNexus.isReached;
  }

  get amount() {
    return this.data.amount;
  }

  set amount(value) {
    this.data.amount = value;
  }

  tick() {
    // Offline progress gives Nexus Points at the recent rate instead (see Nexus.startOfflineGain)
    if (Nexus.offline !== null) return;
    // No automatic Nexus in a Trial: it is completed with the Nexus button
    if (NexusTrials.isRunning) return;
    if (!TimeStudy.reality.isBought) TimeStudy.reality.purchase(true);
    if (Nexus.isAvailable && Nexus.gainedPoints.gte(this.amount)) Nexus.reset();
  }
}
