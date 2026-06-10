<script setup>
import CornerDecoration from '@/components/icons/CornerDecoration.vue';
</script>

<template>
  <section>
    <h2>Slimme bedrijven die snel de juiste keuze maakten</h2>
    <div class="logos">
      <div class="logo">
        <img src="/img/logo%201.png" alt="" />
      </div>
      <div class="logo">
        <img src="/img/logo%202.png" alt="" />
      </div>
      <div class="empty"></div>
      <div class="empty"></div>
      <div class="logo">
        <img src="/img/logo%203.png" alt="" />
      </div>
      <div class="logo">
        <img src="/img/logo%204.png" alt="" />
      </div>
      <div class="logo">
        <img src="/img/logo%205.png" alt="" />
      </div>
      <div class="logo">
        <img src="/img/logo%206.png" alt="" />
      </div>
      <div class="empty"></div>
      <div class="empty"></div>
      <div class="logo">
        <img src="/img/logo%207.png" alt="" />
      </div>
      <div class="logo">
        <img src="/img/logo%208.png" alt="" />
      </div>
    </div>
    <corner-decoration color="var(--accent-700)" class="corner" />
  </section>
</template>

<style scoped>
section {
  position: relative;
  color: black;
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 3rem;
  padding: 4rem 5rem;
  background-image: url('/img/features-background.png');
  background-repeat: no-repeat;
  background-position: bottom;
  background-size: cover;
  margin-bottom: 5rem;
}

.logos {
  width: 100%;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.logo {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  background: var(--neutral-300);
}

.logo,
.empty {
  width: calc(25% - 0.75rem);
  border-radius: 1rem;
}

img {
  width: 50%;
}

.corner {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
}

@media screen and (max-width: 800px) {
  .logo {
    width: calc(50% - 0.5rem);
  }

  .empty {
    display: none;
  }

  .corner {
    bottom: -3rem;
  }
}

@media screen and (max-width: 500px) {
  section {
    padding: 4rem 2rem;
  }
}
</style>
