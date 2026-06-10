<script setup>
import AppButton from '@/components/icons/AppButton.vue';
import CornerDecoration from '@/components/icons/CornerDecoration.vue';

defineProps({
  type: {
    type: String,
    required: true,
  },
  cost: {
    type: String,
    required: true,
  },
  button: {
    type: String,
    required: true,
  },
  buttonTheme: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <article>
    <div class="title">
      <h3>{{ type }}</h3>
      <h4>{{ cost }}</h4>
      <CornerDecoration color="var(--accent-500)" class="corner"/>
    </div>
    <slot></slot>
    <AppButton :button="button" :theme="buttonTheme"> </AppButton>
  </article>
</template>

<style scoped>
article {
  background: var(--neutral-700);
  border-radius: 2rem;
  padding: 3rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: fit-content;
  gap: 2rem;
  min-width: 300px;
}

.title {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  position: relative;
}

h4 {
  font-weight: normal;
}

.corner {
  position: absolute;
  bottom: -1.5rem;
  right: 0;
  width: 3rem;
  rotate: -90deg;
}
</style>
