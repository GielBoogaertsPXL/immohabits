<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import AppButton from '@/components/icons/AppButton.vue';
import CornerDecoration from '@/components/icons/CornerDecoration.vue';

function goToAH() {
  window.location.href = 'https://acceleratehabits.be';
}

const section = ref(null);

function checkScroll() {
  const top = section.value.getBoundingClientRect().top;
  if (top < window.innerHeight * 0.45) {
    section.value.classList.add('in-view');
    window.removeEventListener('scroll', checkScroll);
  }
}

onMounted(() => window.addEventListener('scroll', checkScroll));
onUnmounted(() => window.removeEventListener('scroll', checkScroll));
</script>

<template>
  <section ref="section">
    <div class="text">
      <h3>Heeft u nood aan andere AI oplossingen? Bekijk dan zeker ons volledige aanbod!</h3>
      <p>
        AI-gedreven oplossingen die gewoontes transformeren in groei. Verlies minder tijd en creëer
        meer impact met wat er écht toe doet. Bezoek nu AccelerateHabits voor alle mogelijkheden.
      </p>
      <corner-decoration color="var(--accent-500)" class="corner" />
    </div>
    <div class="pop-up">
      <img src="/img/accelerateHabits.svg" alt="logo AccelerateHabits" />
      <h4>Bezoek AccelerateHabits het moederbedrijf van ImmoHabits voor meer AI oplossingen.</h4>
      <AppButton button="Bezoeken" theme="accent" @click="goToAH"></AppButton>
    </div>
  </section>
</template>

<style scoped>
section {
  margin-bottom: -4rem;
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding-right: 5rem;
}

.text {
  padding: 3.5rem 3.5rem 3.5rem 5rem;
  width: 65%;
  display: flex;
  flex-direction: column;
  gap: 4rem;
  position: relative;
}

h3,
p {
  width: 80%;
}

.corner {
  position: absolute;
  top: 1rem;
  right: 10vw;
  rotate: 180deg;
}

.pop-up {
  width: 35%;
  background: var(--primary-900);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3.5rem;
  color: white;
  padding: 3.5rem;
  border-top-right-radius: 3rem;
  border-top-left-radius: 3rem;
  height: 100%;

  transform: translateY(6rem);
  opacity: 0;
  transition:
    transform 0.8s ease,
    opacity 0.6s ease;
}

section.in-view .pop-up {
  transform: translateY(0);
  opacity: 1;
}

.pop-up h4 {
  font-weight: normal;
}

@media screen and (max-width: 1000px) {
  section {
    flex-direction: column;
    padding: 0 5rem;
    gap: 3rem;
  }

  .text {
    width: 100%;
    align-items: center;
    text-align: center;
    gap: 3rem;
    padding: 3.5rem;
  }

  .pop-up {
    width: 100%;
    text-align: center;
  }
}

@media screen and (max-width: 500px) {
  section {
    padding: 4rem 2rem;
  }

  .text {
    width: 100%;
    padding: 0;
  }

  h3, p {
    width: 100%;
  }

  .corner {
    right: -1rem;
    top: -3rem;
  }

  .pop-up {
    gap: 2rem;
    padding: 3rem 2rem 2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pop-up {
    transform: none;
    opacity: 1;
    transition: none;
  }
}
</style>
