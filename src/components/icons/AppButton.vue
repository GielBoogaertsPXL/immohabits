<script setup>
defineProps({
  button: {
    type: String,
    default: 'Knop',
  },
  theme: {
    type: String,
  },
});
</script>

<template>
  <button :class="theme">
    {{ button }}
  </button>
</template>

<style scoped>
button {
  border-radius: 2rem;
  border: none;
  background-color: var(--neutral-300);
  font: var(--body-normal);
  color: black;
  padding: 0.75rem 2rem;
  font-size: 1.2rem;
  width: fit-content;
  margin-top: 1rem;
}

button:hover {
  cursor: pointer;
}

.dark {
  color: var(--neutral-300);
  background: var(--primary-900);
}

.dark-outline {
  color: var(--primary-900);
  background: none;
  border: 1.5px solid var(--primary-900);
}

.white {
  color: var(--primary-900);
  background: var(--neutral-300);
}

.white-outline {
  color: var(--neutral-300);
  background: none;
  border: 1.5px solid var(--neutral-300);
}

.accent {
  color: var(--neutral-300);
  background: var(--accent-500);
}

.accent-outline {
  color: var(--accent-500);
  background: none;
  border: 1.5px solid var(--accent-500);
}
</style>
