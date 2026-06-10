<script setup>
import AppButton from '@/components/icons/AppButton.vue';
import CornerDecoration from '@/components/icons/CornerDecoration.vue';
</script>

<template>
  <section>
    <h5>BIJ VRAGEN</h5>
    <h2>Contacteer ons</h2>
    <div class="container">
      <form action="">
        <div>
          <label for="voornaam"
            >Voornaam
            <input
              type="text"
              name="voornaam"
              id="voornaam"
              placeholder="Geef hier uw voornaam in"
            />
          </label>
          <label for="naam"
            >Naam
            <input type="text" name="naam" id="naam" placeholder="Geef hier uw naam in" />
          </label>
        </div>
        <div>
          <label for="email"
            >E-mail
            <input type="text" name="email" id="email" placeholder="Geef hier uw email in" />
          </label>
          <label for="bedrijf"
            >Bedrijf*
            <input
              type="text"
              name="bedrijf"
              id="bedrijf"
              placeholder="Geef hier uw bedrijfsnaam in"
            />
          </label>
        </div>
        <label class="bericht" for="bericht"
          >Bericht
          <textarea type="text" name="bericht" id="bericht" placeholder="Geef hier uw bericht in" />
        </label>
        <AppButton button="Verzenden" theme="accent"></AppButton>
      </form>
      <div class="image">
        <img src="/img/contact-image.png" alt="Bellende man" />
      </div>
    </div>
    <corner-decoration color="var(--accent-700)" class="corner" />
  </section>
</template>

<style scoped>
section {
  position: relative;
  background: var(--neutral-300);
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 4rem 5rem;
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
  gap: 1rem;
}

form {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  width: 70%;
  padding-right: 8rem;
}

form div {
  width: 100%;
  display: flex;
  gap: 1.5rem;
}

label {
  width: calc(50% - 1rem);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 0.5rem;
  font: var(--body-normal);
  font-weight: bold;
}

.bericht {
  width: 100%;
}

input,
textarea {
  width: 100%;
  border: none;
  border-radius: 2rem;
  font: var(--body-normal);
  color: grey;
  background: var(--neutral-700);
  padding: 1rem;
}

textarea {
  height: 10rem;
}

.image {
  width: 30%;
}

.image img {
  width: 100%;
}

.corner {
  position: absolute;
  top: 1rem;
  left: 3rem;
  rotate: 90deg;
}

@media screen and (max-width: 1000px) {
  form {
    width: 100%;
    padding: 0;
  }

  form div {
    flex-direction: column;
  }

  label {
    width: 100%;
  }

  .image {
    display: none;
  }
}

@media screen and (max-width: 800px) {
  section {
    padding: 4rem 2rem;
  }

  .corner {
    left: 1rem;
  }
}
</style>
