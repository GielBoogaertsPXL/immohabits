<script setup>
defineProps({
  theme: {
    type: String,
    default: 'light',
  }
})
</script>

<template>
  <article :class="theme">
    <slot></slot>
  </article>
</template>

<style scoped>
article {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  width: calc(100% - 10rem);
  border-radius: 0.5rem;
  padding: 4rem 5rem;
}
</style>
