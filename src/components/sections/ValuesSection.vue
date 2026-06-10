<script setup>
import clock from '../../../public/img/clock.png';
import brain from '../../../public/img/brain.png';
import shield from '../../../public/img/shield.png';
import ValueCard from '@/components/items/ValueCard.vue';
</script>

<template>
  <section>
    <h2>Waarden die ons beschrijven</h2>
    <div class="values">
      <ValueCard
        :img="clock"
        alt="Afbeelding van een klok"
        title="Efficiëntie"
        body="We elimineren onnodig werk zodat vastgoedprofessionals zich kunnen focussen op waardevolle activiteiten."
      />
      <ValueCard
        :img="brain"
        alt="Afbeelding van een brein"
        title="Praktische innovatie"
        body="We bouwen technologie die niet alleen slim is, maar ook onmiddellijk bruikbaar in de dagelijkse vastgoedpraktijk."
      />
      <ValueCard
        :img="shield"
        alt="Afbeelding van een schild"
        title="Betrouwbaarheid"
        body="Onze workflows werken altijd en overal, zodat professionals kunnen rekenen op consistente ondersteuning."
      />
    </div>
  </section>
</template>

<style scoped>
section {
  padding: 7rem 5rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
  width: 100%;
  background: var(--neutral-500);
}

.values {
  width: 100%;
  display: flex;
  gap: 1rem;
}

@media screen and (max-width: 1200px) {
  section {
    align-items: center;
  }

  .values {
    flex-direction: column;
  }
}

@media screen and (max-width: 800px) {
  section {
    padding: 4rem 2rem;
    text-align: center;
  }
}
</style>
