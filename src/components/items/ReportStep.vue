<script setup>
import CornerDecoration from '@/components/icons/CornerDecoration.vue';

defineProps({
  step: {
    type: Number,
    required: true,
  },
  info: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div class="step">
    <corner-decoration color="var(--accent-700)" class="corner" />
    <div class="title">
      <h3>Stap {{ step }}</h3>
      <slot></slot>
    </div>
    <p>{{ info }}</p>
  </div>
</template>

<style scoped>
.step {
  position: relative;
  width: 100%;
  border: 1px solid var(--neutral-300);
  border-radius: 2rem;
  padding: 2rem;
}

.step h3 {
  color: var(--accent-700);
}

.title {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.corner {
  position: absolute;
  top: 1.5rem;
  left: 1.3rem;
  width: 2rem;
  height: 2rem;
  rotate: 90deg;
}
</style>
