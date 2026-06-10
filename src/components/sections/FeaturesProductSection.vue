<script setup></script>

<template>
  <section>
    <div class="title">
      <h5>FEATURES VOOR U</h5>
      <h2>Onze AI, uw eerste keuze tot slimmer werken!</h2>
    </div>
    <div class="combination">
      <div class="text">
        <h4>Volledige automatisering en tijdsbesparing!</h4>
        <p>
          U moet niet langer nog zoveel moeite -doen! Upload eenvoudig uw foto’s per kamer en laat
          ons de rest doen. Nadat u de beelden heeft toegevoegd, worden ze automatisch geanalyseerd.
          Binnen enkele minuten ontvangt u een duidelijk en uitgebreid rapport met een overzicht per
          kamer. Zo krijgt u snel en doeltreffend inzicht in de situatie van elke ruimte, zonder dat
          u zelf tijd hoeft te besteden aan het opstellen van een verslag.
        </p>
        <img src="/img/oval.svg" alt="ovaal" class="first-oval" />
      </div>
      <div class="image">
        <img src="/img/product_firstimage.png" alt="" />
      </div>
    </div>
    <div class="fulltext">
      <h4>Aangepast aan uw huisstijl of persoonlijke stijl.</h4>
      pU ontvangt een volledig en professioneel opgemaakt rapport in een formaat naar keuze. Het
      document is overzichtelijk gestructureerd en klaar voor gebruik, zodat u het onmiddellijk kunt
      delen met uw klant of om het zelf te gebruiken. Zo bespaard u tijd op het opmaken van
      verslagen en beschikt u meteen over een duidelijke en professionele rapportage.
    </div>
    <div class="combination">
      <div class="image">
        <img src="/img/product_secondimage.png" alt="" />
      </div>
      <div class="text">
        <h4>Altijd en overal bereikbaar.</h4>
        <p>
          Werk eenvoudig op elk toestel, of u nu op kantoor bent of ter plaatse bij een klant. U
          hebt altijd toegang tot uw gegevens via een veilige online omgeving. Alle informatie en
          rapporten worden automatisch opgeslagen in de cloud, zodat ze veilig bewaard blijven en u
          er op elk moment en vanaf elke locatie bij kunt. Zo werkt u flexibel, efficiënt en zonder
          zorgen over het verlies van belangrijke bestanden.
        </p>
        <img src="/img/oval.svg" alt="ovaal" class="second-oval" />
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  width: 100%;
  padding: 5rem 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6rem;
}

.title {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-self: flex-start;
}

h5 {
  color: var(--primary-500);
  font-weight: lighter;
}

.combination {
  width: 100%;
  display: flex;
  gap: 6rem;
}

.text,
.image {
  width: 50%;
}

.text {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.text img {
}

.first-oval,
.second-oval {
  position: absolute;
  height: 120%;
  z-index: -1;
}

.first-oval {
  left: -2rem;
  bottom: 0;
}

.second-oval {
  right: -2rem;
  bottom: 0;
}

.fulltext {
  width: 80%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  background: var(--accent-100);
  border-radius: 2rem;
  padding: 4rem 6rem;
}

@media screen and (max-width: 800px) {
  section {
    padding: 4rem 2rem;
  }
}

@media screen and (max-width: 600px) {
  .combination {
    flex-direction: column;
    gap: 5rem;
  }

  .text, .image {
    width: 100%;
  }

  .image img {
    width: 100%;
  }

  .fulltext {
    width: 100%;
    padding: 3rem;
  }
}
</style>
