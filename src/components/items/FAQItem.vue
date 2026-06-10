<script setup>
import { ref } from 'vue';

defineProps({
  question: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
});

const isOpen = ref(false);
</script>

<template>
  <div class="faq-item">
    <div class="question" @click="isOpen = !isOpen">
      <img
        src="../../../public/img/arrow.png"
        alt="Afbeelding van een pijl"
        :class="{ rotated: isOpen }"
      />
      <p>{{ question }}</p>
    </div>
    <div class="answer" :class="{ open: isOpen }">
      <p>{{ answer }}</p>
    </div>
  </div>
</template>

<style scoped>
.faq-item {
  width: 100%;
  border-top: 1px solid;
  border-top: 1px solid var(--primary-900);
  padding: 0.5rem 1rem;
}

.question {
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
}

.question p {
  font-weight: bold;
}

img {
  transition: transform 0.3s ease;
}

img.rotated {
  transform: rotate(90deg);
}

.answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
  padding-left: 4.2rem;
}

.answer.open {
  max-height: 200px;
  padding-left: 4.2rem;
  padding-bottom: 0.5rem;
}
</style>
