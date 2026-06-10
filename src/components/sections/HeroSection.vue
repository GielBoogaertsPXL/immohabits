<script setup>
import CornerDecoration from '@/components/icons/CornerDecoration.vue';

defineProps({
  bgColor: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    required: true,
  },
  colorCorner: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
  },
  image: {
    type: String,
  },
});
</script>

<template>
  <section :style="{ background: bgColor, color: color }">
    <div class="left">
      <h1>{{ title }}</h1>
      <h3>{{ subtitle }}</h3>
      <slot name="left"></slot>
    </div>
    <div class="right">
      <div v-if="image" class="clipped-image" :style="{ backgroundImage: `url(${image})` }"></div>
      <slot name="right"></slot>
    </div>
    <CornerDecoration class="corner" :color="colorCorner" />
  </section>
</template>

<style scoped>
section {
  position: relative;
  width: 100%;
  display: flex;
  gap: 5rem;
  padding: 6rem 0 5rem 5rem;
}

.left {
  width: 700px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5rem;
}

.right {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.clipped-image {
  flex-shrink: 0;
  height: 702px;
  width: 914px;
  background-size: cover;
  background-position: center;
  clip-path: path(
    'M840.16,3.31c-59.67-19.2-137.69,46.93-199.53,158.53-3.11-83.55-28.32-144-73.51-158.54-55.28-17.78-126.31,37.68-185.64,134.68-5.3-68.13-28-116.9-67.18-130.9C233.33-21.87,112.64,108.61,44.74,298.52c-67.91,189.91-57.32,367.33,23.65,396.29,73.29,24.85,148.54-90.94,225.74-347.36-.97,3.69-1.91,7.37-2.82,11.04-17.16,68.92-23.97,134.05-21.05,188.69,2.08,39.07,9.14,72.77,20.95,98.66,12.32,27.02,29.82,45.53,52.24,52.74,59.66,19.2,137.68-46.93,199.52-158.52,3.11,83.54,28.32,143.99,73.51,158.53,81.86,26.33,198.3-107.96,260.06-299.96,61.77-192,45.48-368.99-36.38-395.32ZM276.39,537.73h-.5c.17-.3.34-.59.51-.89,0,.3,0,.59,0,.89ZM626.49,311.61c-11.03,7.09-21.23,15.33-30.46,24.56-17.25,17.25-31.06,37.93-40.31,60.94h0c-8.45,21.01-13.09,43.94-13.09,67.97,0-97.06-75.85-176.41-171.51-181.99-3.57-.21-7.17-.32-10.8-.32,3.67,0,7.31-.11,10.92-.33,46-2.71,87.4-22.47,117.99-53.07,33-32.99,53.4-78.56,53.4-128.91,0,50.35,20.4,95.92,53.4,128.91,2.7,2.7,5.48,5.32,8.35,7.84,9.51,8.4,19.91,15.82,31.03,22.1,26.44,14.94,56.99,23.46,89.53,23.46-36.27,0-70.06,10.59-98.45,28.84Z'
  );
}

h3 {
  font-weight: normal;
}

.corner {
  position: absolute;
  left: 2rem;
  bottom: 2rem;
}

@media screen and (max-width: 600px) {
  section {
    padding: 4rem 2rem;
  }

  .right {
    display: none;
  }

  .left {
    width: 100%;
    align-items: center;
    text-align: center;
    gap: 2rem;
  }

  .corner {
    bottom: -2rem;
  }
}
</style>
