<script setup></script>

<template>
  <section>
    <div class="title">
      <h5>ONS VERHAAL</h5>
      <h2>Hoe we gestart zijn met ImmoHabits</h2>
    </div>

    <div class="container">
      <div class="text">
        <p>
          ImmoHabits is ontstaan vanuit een duidelijke nood in de vastgoedsector. Klanten zochten
          naar een snellere, efficiëntere manier om plaatsbeschrijvingen op te maken, zonder in te
          boeten op kwaliteit en nauwkeurigheid. Het traditionele proces bleek te tijdrovend en
          gevoelig voor fouten, waardoor er vraag ontstond naar een slimmere oplossing.
        </p>
      </div>
      <div class="image">
        <img src="/img/approach_1.jpg" alt="Vastgoedmakelaars" />
      </div>
    </div>

    <div class="container">
      <div class="image">
        <img src="/img/approach_2.png" alt="AI" />
      </div>
      <div class="text">
        <p>
          Vanuit die behoefte werd de AI-tool ontwikkeld: een innovatieve manier om
          plaatsbeschrijvingen te vereenvoudigen en te automatiseren. Wat begon als een antwoord op
          een concreet probleem, groeide al snel uit tot de basis van het bedrijf zelf.
        </p>
      </div>
    </div>

    <div class="container">
      <div class="text">
        <p>
          ImmoHabits staat vandaag symbool voor die visie: technologie inzetten om
          vastgoedprofessionals te ondersteunen, processen te versnellen en de standaard in de
          sector te verbeteren.
        </p>
      </div>
      <div class="image">
        <img src="/img/approach_3.png" alt="AI huizen" />
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  padding: 6rem 5rem;
  display: flex;
  flex-direction: column;
  gap: 5rem;
  width: 100%;
  background: var(--neutral-300);
}

.title {
  display: flex;
  flex-direction: column;
}

h2 {
  margin-bottom: 2rem;
  color: black;
}

h5 {
  color: var(--primary-500);
  font-weight: lighter;
}

.container {
  display: flex;
}

.text,
.image {
  width: 50%;
}

.text {
  display: flex;
  align-items: center;
  justify-content: center;
}

.image {
  padding: 1.5rem;
}

.image img {
  width: 100%;
  border-radius: 8rem 2rem 2rem 8rem;
}

.image:nth-child(even) img {
  border-radius: 2rem 8rem 8rem 2rem;
}

p {
  width: 80%;
}

@media screen and (max-width: 800px) {
  section {
    gap: 3rem;
    padding-bottom: 1rem;
  }

  .container {
    flex-direction: column;
    gap: 3rem;
  }

  .text,
  .image {
    width: 100%;
    text-align: center;
  }

  .image img {
    border-radius: 8rem 8rem 8rem 8rem;
  }

  .image:nth-child(even) img {
    border-radius: 8rem 8rem 8rem 8rem;
  }
}

@media screen and (max-width: 500px) {
  section {
    padding: 4rem 2rem;
  }
}
</style>
