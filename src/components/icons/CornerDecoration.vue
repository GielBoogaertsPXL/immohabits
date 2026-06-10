<script setup>
defineProps({
  color: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <svg viewBox="0 0 81 82">
    <line x1="4.55434" x2="4.55434" y2="80" :stroke="color" stroke-width="9" />
    <line x1="80.0257" y1="76.9833" x2="0.0271729" y2="76.5002" :stroke="color" stroke-width="9" />
  </svg>
</template>

<style scoped>
svg {
  width: 5rem;
  height: 5rem;
  fill: none;
}
</style>
