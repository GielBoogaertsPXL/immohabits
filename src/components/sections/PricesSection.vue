<script setup>
import PriceCard from '@/components/items/PriceCard.vue';
</script>

<template>
  <section>
    <h3>Onze eerlijke en transparante prijzen</h3>
    <div class="prices">
      <PriceCard
        id="first"
        button="Probeer het uit"
        buttonTheme="accent-outline"
        type="Testrapport"
        cost="Gratis"
      >
        <ul>
          <li>Rapport om te proberen</li>
          <li>Volledig gratis</li>
          <li>Tot 50 foto's</li>
          <li>PDF/Word export</li>
          <li>In uw gewenste taal</li>
        </ul>
      </PriceCard>

      <PriceCard
        id="second"
        button="Contacteer ons"
        buttonTheme="white"
        type="Per rapport"
        cost="Vanaf €30"
      >
        <ul>
          <li>Prijs is afhankelijk van het aantal foto's</li>
          <li>Tot 50 foto's: €30/rapport</li>
          <li>Tot 200 foto's: €40/rapport</li>
          <li>Tot 500 foto's: €50/rapport</li>
          <li>vanaf 500 foto's: €60/rapport</li>
        </ul>
      </PriceCard>

      <PriceCard
        id="third"
        button="Contacteer ons"
        buttonTheme="accent"
        type="Enterprise"
        cost="Onbepaald"
      >
        <ul>
          <li>Extra voordelen van bedrijven</li>
          <li>Laagste prijs per rapport</li>
          <li>Gratis vertalingen</li>
          <li>Rapport in eigen huisstijl</li>
          <li>Rechtstreekse contactpersoon</li>
        </ul>
      </PriceCard>
    </div>
  </section>
</template>

<style scoped>
section {
  width: 100%;
  gap: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4rem 5rem;
}

.prices {
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  width: 100%;
}

#second {
  background-image: url('/img/pricecard-background.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  color: var(--neutral-300);
  width: 40%;
}

#second ul {
  margin-top: 3.5rem;
}

#second li {
  border-color: var(--neutral-300);
}

#first,
#third {
  width: 30%;
}

#first {
  background: var(--neutral-500);
}

h3 {
  margin-bottom: 4rem;
  align-self: start;
}

li {
  margin-left: 1rem;
  font: var(--body-normal);
  border-top: 1.5px solid var(--accent-500);
  padding: 1rem 0;
}

li:nth-last-child(1) {
  border-bottom: 1.5px solid var(--accent-500);
}

@media (max-width: 1100px) {
  .prices {
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  #first,
  #second,
  #third {
    width: 100%;
  }

  #second ul {
    margin-top: 0;
  }
}
</style>
