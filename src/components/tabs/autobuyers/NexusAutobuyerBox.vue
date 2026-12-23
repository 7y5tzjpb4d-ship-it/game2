<script>
import AutobuyerBox from "./AutobuyerBox";
import AutobuyerInput from "./AutobuyerInput";

export default {
  name: "NexusAutobuyerBox",
  components: {
    AutobuyerBox,
    AutobuyerInput,
  },
  props: {
    isModal: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  computed: {
    autobuyer: () => Autobuyer.nexus,
  },
};
</script>

<template>
  <AutobuyerBox
    :autobuyer="autobuyer"
    :is-modal="isModal"
    name="Automatic Nexus"
  >
    <template #intervalSlot>
      <div class="c-autobuyer-box__small-text">
        Also buys the Nexus study when it can.
      </div>
    </template>
    <template #toggleSlot>
      <div>
        Target Nexus Points:
      </div>
      <AutobuyerInput
        :autobuyer="autobuyer"
        type="decimal"
        property="amount"
      />
    </template>
  </AutobuyerBox>
</template>
