<script setup>
import CornerDecoration from '@/components/icons/CornerDecoration.vue';
</script>

<template>
  <section>
    <div class="title">
      <h5>Onze Missie</h5>
      <h2>Zo maken wij het u eenvoudig</h2>
    </div>
    <div class="container">
      <div class="image">
        <img src="/img/mission.png" alt="Glimlachende man">
      </div>
      <div class="text">
        <p>Wij automatiseren repetitieve vastgoedtaken met AI-gedreven workflows.</p>
        <p>Wij blijven onze processen vereenvoudigen en centraliseren in één slimme omgeving.</p>
        <p>Wij bouwen tools die 24/7 beschikbaar zijn en professionals direct tijd laten winnen.</p>
        <img src="/img/approach-background.png" alt="gradient" />
      </div>
    </div>
    <corner-decoration color="var(--accent-500)" class="corner" />
  </section>
</template>

<style scoped>
section {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4rem;
  padding: 5rem 4rem;
  margin-bottom: 5rem;
  overflow-x: clip;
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

.image {
  width: 50%;
}

.text {
  position: relative;
  width: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6rem;
}

.text p {
  width: 50%;
  text-align: center;
}

.text img {
  position: absolute;
  height: 35rem;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
}

.corner {
  position: absolute;
  bottom: 1rem;
  left: 4rem;
}

.image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.image img {
  border-radius: 4rem;
}

@media screen and (max-width: 800px) {
  .image {
    display: none;
  }

  .text {
    width: 100%;
  }

  .text p {
    width: 80%;
  }
}

@media screen and (max-width: 500px) {
  section {
    padding: 4rem 2rem;
  }
  .text {
    gap: 3rem;
  }

  h2 {
    margin-bottom: 5rem;
  }

  .corner {
    left: 1rem;
  }
}
</style>
