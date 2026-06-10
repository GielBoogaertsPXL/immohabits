<script setup>
import CornerDecoration from '@/components/icons/CornerDecoration.vue';

defineProps({
  logo: {
    type: String,
    required: false,
  },
  title: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: false,
    default: 5,
    validator: (value) => value >= 1 && value <= 5,
  },
});
</script>

<template>
  <article>
    <div class="image">
      <slot></slot>
    </div>
    <div class="description">
      <h4>{{ title }}</h4>
      <h5>{{ body }}</h5>
      <ul>
        <li>{{ author }}</li>
      </ul>
      <div class="stars" :aria-label="`${rating} out of 5 stars`">
        <span
          v-for="n in 5"
          :key="n"
          class="star"
          :class="{ filled: n <= rating }"
          aria-hidden="true"
          >★</span
        >
      </div>
      <svg viewBox="0 0 39 39" class="square">
        <rect width="39" height="39" fill="#1373A2" />
      </svg>
      <corner-decoration color="var(--accent-500)" class="corner" />
    </div>
  </article>
</template>

<style scoped>
h4 {
}

h5 {
  font-weight: normal;
  width: 80%;
}

article {
  width: 100%;
  display: flex;
  height: fit-content;
  border-radius: 3rem;
  overflow: hidden;
  position: relative;
}

.image {
  width: 20rem;
}

.image :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.description {
  width: 100%;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  background: var(--accent-100);
  color: black;
}

li {
  color: var(--primary-500);
  font-style: italic;
  margin-left: 1rem;
}

.corner {
  position: absolute;
  right: 2rem;
  bottom: 1.5rem;
  width: 4rem;
  rotate: -90deg;
}

.square {
  position: absolute;
  right: 3.6rem;
  bottom: 3.5rem;
  fill: var(--primary-700);
  width: 2.5rem;
  height: 2.5rem;
}

.stars {
  position: absolute;
  top: 2rem;
  right: 2rem;
  display: flex;
  gap: 0.25rem;
}

.star {
  font-size: 1.5rem;
  color: var(--neutral-300);
}

.star.filled {
  color: var(--accent-500);
}

@media screen and (max-width: 1000px) {
  .stars {
    position: static;
  }
}

@media screen and (max-width: 600px) {
  .image {
    width: 30%;
  }

  .image :deep(img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}
</style>
