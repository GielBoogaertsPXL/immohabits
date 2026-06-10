<script setup>
import AppButton from '@/components/icons/AppButton.vue';
import ReportStep from '@/components/items/ReportStep.vue';
import CornerDecoration from '@/components/icons/CornerDecoration.vue';
</script>

<template>
  <section>
    <div class="left">
      <corner-decoration color="var(--accent-700)" class="corner" id="top-right" />
      <corner-decoration color="var(--accent-700)" class="corner" id="bottom-left" />
      <h5>TESTRAPPORT</h5>
      <h2>
        Wilt u het zelf eens uittesten? <br />
        Maak hier dan uw eerste testrapport, helemaal gratis!
      </h2>
      <p>
        Maak een kort rapport van een pand naar keuze aan de hand van deze makkelijke AI tool.
        Upload een paar foto’s, geef het pand een naam en noteer welke kamer dit is op welke
        verdieping. Wij beloven u een snel en kwalitatief rapport.
      </p>
      <form action="">
        <input type="text" placeholder="Schrijf de naam van het pand hier" />
        <select>
          <option value="" selected>Kies hier welke kamer er zichtbaar is</option>
          <option value="livingRoom">Woonkamer</option>
          <option value="kitchen">Keuken</option>
          <option value="bedRoom">Slaapkamer</option>
        </select>
        <select>
          <option value="" selected>Kies hier op welke verdieping de kamer is</option>
          <option value="groundFloor">Gelijkvloers</option>
          <option value="firstFloor">1ste verdieping</option>
          <option value="secondFloor">2ste verdieping</option>
          <option value="thirdFloor">3de verdieping</option>
        </select>
        <div class="upload">Upload uw foto's hier.</div>
        <textarea class="details">Hier kan u details vermelden (optioneel)</textarea>
        <AppButton button="Bevestigen" theme="accent" />
      </form>
    </div>
    <div class="right">
      <div class="steps">
        <h5>Met deze simpele stappen maakt u een rapport in minder dan 5 minuten!</h5>
        <ReportStep info="Maak een aantal foto's van alle gewenste kamers in het pand." :step="1">
          <img src="/img/instagram_accent.png" alt="instagram" />
        </ReportStep>

        <ReportStep
          info="Upload de gemaakte foto’s in het upload vak en klik op bevestig."
          :step="2"
        >
          <img src="/img/upload_accent.png" alt="instagram" />
        </ReportStep>

        <ReportStep
          info="Kies welke kamers er zichtbaar zijn en op welke verdiepingen deze zich bevinden. Voeg eventueel een aantal details toe."
          :step="3"
        >
          <img src="/img/list_accent.png" alt="instagram" />
        </ReportStep>

        <ReportStep
          info="Klik op bevestigen en uw rapport wordt onmiddelijk geschreven zonder enige moeite."
          :step="4"
        >
          <img src="/img/file_accent.png" alt="instagram" />
        </ReportStep>
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  display: flex;
  align-items: center;
  gap: 3rem;
  background-color: var(--neutral-300);
  color: black;
  padding: 4rem 5rem;
}

h5 {
  color: var(--primary-500);
  font-weight: lighter;
}

.left {
  position: relative;
  width: 60%;
  display: flex;
  flex-direction: column;
  gap: 3rem;
  padding-right: 3rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

select,
input,
textarea,
.upload {
  width: 100%;
  border: none;
  border-radius: 2rem;
  font: var(--body-normal);
  color: grey;
  background: var(--neutral-700);
  padding: 1rem;
}

textarea,
.upload {
  height: 10rem;
  padding: 1.2rem;
}

.upload {
  border: 1px solid var(--accent-500);
  display: flex;
  justify-content: center;
  align-items: center;
}

select:focus,
textarea:focus {
  border: none;
}

.right {
  width: 40%;
}

.steps {
  width: 100%;
  background: var(--accent-100);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-radius: 2rem;
}

.steps h5 {
  color: black;
  margin-bottom: 1rem;
  font-weight: bold;
}

img {
  width: auto;
  height: 2rem;
}

.corner {
  position: absolute;
  width: 5rem;
  height: 5rem;
}

#top-right {
  rotate: 180deg;
  right: 1rem;
}

#bottom-left {
  bottom: -2.5rem;
  left: -3rem;
}

@media (max-width: 1000px) {
  section {
    flex-direction: column;
    gap: 8rem;
  }

  .left {
    width: 100%;
    padding-right: 0;
  }

  .right {
    width: 100%;
  }
}

@media screen and (max-width: 800px) {
  section {
    padding: 4rem 2rem;
  }
}
</style>
