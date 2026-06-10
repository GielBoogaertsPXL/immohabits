<script setup>
import AppButton from '@/components/icons/AppButton.vue';

defineProps({
  title: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  button: {
    type: String,
  },
  buttonTheme: {
    type: String,
  },
});
</script>

<template>
  <article>
    <h1>{{ title }}</h1>
    <h5>{{ body }}</h5>
    <AppButton v-if="button" class="button" button="Boeken" :theme="buttonTheme"></AppButton>
  </article>
</template>

<style scoped>
article {
  background-image: url('/img/cta-background.svg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  width: calc(100% - 10rem);
  border-radius: 3rem;
  padding: 4rem 5rem;
}

h5 {
  font-weight: normal;
}

.button {
  padding-right: 3.5rem;
  padding-left: 3.5rem;
}

@media screen and (max-width: 800px) {
  article {
    padding: 3rem 2rem;
    text-align: center;
  }
}

@media screen and (max-width: 500px) {
  article {
    width: calc(100% - 4rem);
  }
}
</style>
