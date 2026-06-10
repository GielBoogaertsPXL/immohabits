<script setup>
import ClientComment from '@/components/items/ClientComment.vue';
</script>

<template>
  <section>
    <h5>HET SUCCES</h5>
    <h2>Succesverhalen van slimme werkers zoals u</h2>
    <div class="clientList">
      <ClientComment
        title="De snelheid die wij nodig hadden"
        body="ImmoHabits heeft onze manier van werken echt veranderd. Wat vroeger een taak van uren (soms dagen) was, is nu een kwestie van minuten."
        author="Leen Arits"
        :rating="4"
      >
        <img src="/img/client_1.png" alt="Glimlachende vrouw" />
      </ClientComment>
      <ClientComment
        title="Geweldige schadedetectie"
        body="Het systeem detecteert regelmatig schadegevallen die we zelf niet eens opgemerkt hadden bij het maken van de foto's!"
        author="Bert Bollen"
        :rating="5"
      >
        <img src="/img/client_2.png" alt="Glimlachende man" />
      </ClientComment>
    </div>
  </section>
</template>

<style scoped>
section {
  width: 100%;
  background-color: var(--neutral-500);
  color: var(--neutral-300);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: fit-content;
  padding: 4rem 5rem;
}

.clientList {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  height: fit-content;
}

h2 {
  margin-bottom: 2rem;
  color: black;
}

h5 {
  color: var(--primary-500);
  font-weight: lighter;
}

@media screen and (max-width: 500px) {
  section {
    padding: 4rem 2rem;
  }
}
</style>
