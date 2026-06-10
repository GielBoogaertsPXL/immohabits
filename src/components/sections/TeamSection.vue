<script setup>
import TeamCard from '@/components/items/TeamCard.vue';
</script>

<template>
  <section>
    `
    <div class="title">
      <h5>Wie we zijn</h5>
      <h2>Het dream team</h2>
    </div>
    <div class="team">
      <TeamCard job="CEO" name="Gert B." image="/img/ceo.png" />
      <TeamCard job="Programmeur" name="Sabina K." image="img/programmer.png" />
      <TeamCard job="Systeembeheerder" name="Wilfried L." image="/img/systemer.png" />
      <TeamCard job="Netwerkbeheerder" name="Janneke J." image="/img/networker.png" />
    </div>
  </section>
</template>

<style scoped>
section {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  padding: 4rem 5rem;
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

.team {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  width: 100%;
}

@media screen and (max-width: 1000px) {
  .team {
    gap: 3rem;
  }
}

@media screen and (max-width: 500px) {
  section {
    padding: 4rem 2rem;
  }
}
</style>
