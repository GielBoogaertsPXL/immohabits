<script setup>
import AppButton from '@/components/icons/AppButton.vue';
import CornerDecoration from '@/components/icons/CornerDecoration.vue';
</script>

<template>
  <section>
    <CornerDecoration color="var(--accent-500)" class="corner" />
    <div class="text">
      <h3>Kom alles te weten over onze nieuwste technologische snufjes met onze nieuwsbrief!</h3>
      <h5>
        Blijf voorop in de vastgoedwereld met ImmoHabits. Schrijf je in voor onze nieuwsbrief en
        ontdek hoe AI vastgoedkantoren helpt om rapporten sneller, slimmer en efficiënter op te
        maken. Ontvang praktische tips, inzichten en updates die je helpen tijd te besparen en je
        workflow te verbeteren.
      </h5>
      <h5>
        Meld je vandaag nog aan en ontdek hoe ImmoHabits jouw vastgoedprocessen kan versnellen.
      </h5>
      <AppButton class="button" button="Inschrijven" theme="accent" />
    </div>
    <div class="image">
      <img src="/img/newsletter.png" alt="newsletter" />
    </div>
  </section>
</template>

<style scoped>
section {
  position: relative;
  width: 100%;
  background: var(--neutral-300);
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 4.5rem 5rem;
}

.corner {
  position: absolute;
  top: 1rem;
  left: 1rem;
  rotate: 90deg;
}

.text {
  width: 55%;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.image {
  width: 45%;
  padding-left: 4rem;
}

.image img {
  border-radius: 3rem;
  width: 100%;
}

button {
  width: 100%;
}

h3 {
  width: 100%;
}

h5 {
  font-weight: normal;
  width: 80%;
  min-width: 450px;
}

@media (max-width: 900px) {
  section {
    justify-content: flex-start;
  }

  .image {
    display: none;
  }

  .text {
    width: 100%;
    text-align: center;
  }

  h5 {
    width: 100%;
    min-width: 0;
  }
}

@media screen and (max-width: 600px) {
  section {
    padding: 4rem 2rem;
  }

  .image {
    display: none;
  }
}
</style>
