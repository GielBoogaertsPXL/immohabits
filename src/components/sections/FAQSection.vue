<script setup>
import FAQItem from '@/components/items/FAQItem.vue';
</script>

<template>
  <section>
    <h2>FAQ</h2>
    <div class="questions">
      <FAQItem question="Hoe gebruik ik de plaatsbeschrijvingstool?" answer="Antwoord" />
      <FAQItem question="Waar vind ik de settings?" answer="Antwoord" />
      <FAQItem question="Hoe vind ik mijn login gegevens terug?" answer="Antwoord" />
      <FAQItem question="Hoe gebruik ik de plaatsbeschrijvingstool?" answer="Antwoord" />
    </div>
  </section>
</template>

<style scoped>
section {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 3rem;
  padding: 6rem 5rem;
}

.questions {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.questions:last-child {
  border-bottom: 1px solid var(--primary-900);
  margin-bottom: 2rem;
}

@media screen and (max-width: 800px) {
  section {
    padding: 4rem 2rem;
  }
}
</style>
