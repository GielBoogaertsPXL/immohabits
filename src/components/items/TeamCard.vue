<script setup>
defineProps({
  image: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  job: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <article>
    <div class="image">
      <img :src="image" :alt="name" />
    </div>
    <div class="text">
      <h4>{{ name }}</h4>
      <p>{{ job }}</p>
    </div>
  </article>
</template>

<style scoped>
article {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: calc(25% - 1.333rem);
  padding: 0;
  border-radius: 8rem 8rem 1rem 1rem;
  overflow: hidden;
}

.image {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

img {
  height: 100%;
}

.text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--primary-100);
  width: 100%;
}

@media screen and (max-width: 1000px) {
  article {
    width: calc(50% - 1.5rem);
    border-radius: 15rem 15rem 1rem 1rem;
  }

  img {
    width: 100%;
  }
}

@media screen and (max-width: 650px) {
  article {
    width: 100%;
  }

  img {
    width: 100%;
  }
}
</style>
