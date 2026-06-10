<script setup>
defineProps({
  img: {
    type: String,
  },
  alt: {
    type: String,
  },
  title: {
    type: String,
  },
  body: {
    type: String,
  },
});
</script>

<template>
  <article>
    <img :src="img" :alt="alt" />
    <div>
      <h3>{{ title }}</h3>
      <p>{{ body }}</p>
    </div>
  </article>
</template>

<style scoped>
article {
  width: calc(33.333% - 0.666rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: var(--accent-100);
  padding: 2rem;
  border-radius: 2rem;
  aspect-ratio: 1 / 1;
}

h3 {
  margin-bottom: 1rem;
}

img {
  height: 25%;
  width: auto;
  align-self: end;
}

@media screen and (max-width: 1200px) {
  article {
    width: 100%;
    aspect-ratio: auto;
  }
}

@media screen and (max-width: 800px) {
  article {
    gap: 1.5rem;
  }

  img {
    align-self: center;
  }
}
</style>
