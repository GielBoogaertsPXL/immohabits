<script setup>
import GlassCard from '@/components/items/GlassCard.vue';
</script>

<template>
  <section>
    <div class="title">
      <h5>FEATURES VOOR U</h5>
      <h2>Onze AI, uw eerste keuze tot slimmer werken!</h2>
    </div>
    <div class="features">
      <GlassCard class="text" id="first">
        <img src="/img/clock.png" alt="clock" />
        <h4>Bespaar uren aan analyse en schrijven</h4>
        <p>Het volledige verslag wordt voor u opgesteld, en dient enkel nog nagelezen te worden.</p>
      </GlassCard>
      <div class="image" id="second">
        <img src="/img/desk.png" alt="" />
      </div>
      <div class="image" id="third">
        <img src="/img/paper.png" alt="" />
      </div>
      <GlassCard class="text" id="fourth">
        <img src="/img/world.svg" alt="clock" />
        <h4>Meteen in de juiste taal</h4>
        <p>
          De plaatsbeschrijving kan opgemaakt worden in elke gewenste taal, of zelfs in meerdere
          tegelijk
        </p>
      </GlassCard>
      <GlassCard class="text" id="fifth">
        <img src="/img/exclamation.svg" alt="clock" />
        <h4>Geavanceerde schadedetectie</h4>
        <p>Grondige analyse van elke foto met automatische herkenning van schade en gebreken.</p>
      </GlassCard>
      <div class="image" id="sixth">
        <img src="/img/broken-window.png" alt="" />
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  display: flex;
  flex-direction: column;
  gap: 5rem;
  width: 100%;
  padding: 7rem 5rem;
  background-image: url('/img/features-background.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}

h2 {
  margin-bottom: 2rem;
  color: black;
}

h5 {
  color: var(--primary-500);
  font-weight: lighter;
}

.title {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.features {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
}

div {
  width: 50%;
}

.text {
  padding: 7rem 9rem;
  gap: 3rem;
}

.text img {
  align-self: center;
  margin-bottom: 1.5rem;
}

.image {
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image img {
  width: 100%;
}

#first {
  border-top-left-radius: 17.5rem;
}

#second img {
  border-top-right-radius: 17.5rem;
}

#fifth {
  border-bottom-left-radius: 17.5rem;
}

#sixth img {
  border-bottom-right-radius: 17.5rem;
}

h5 {
  font-weight: normal;
}

@media (max-width: 1225px) {
  h2 {
    width: 100%;
    text-align: center;
  }

  .text {
    width: 100%;
    margin-bottom: 3rem;
    align-items: center;
    text-align: center;
  }

  .text:nth-child(1) {
    margin-bottom: 0;
  }

  .image {
    padding: 3rem 0;
  }

  #first {
    border-top-right-radius: 17.5rem;
  }

  #second img,
  #third img,
  #fifth,
  #sixth img {
    border-radius: 0;
  }

  #sixth img {
    border-bottom-left-radius: 17.5rem;
  }

  #sixth {
    padding-top: 0;
  }
}

@media (max-width: 800px) {
  .image {
    width: 100%;
  }

  .text {
    padding: 4rem 2rem;
  }

  #second {
    padding-bottom: 0;
  }

  #fourth,
  #fifth {
    border-radius: 0;
  }

  #sixth img {
    border-bottom-left-radius: 17.5rem;
    border-bottom-right-radius: 17.5rem;
  }
}

@media (max-width: 800px) {
  section {
    padding: 4rem 2rem;
  }
}
</style>
