<script setup>
import AppButton from '@/components/icons/AppButton.vue';

import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Api from '@/services/api.services.js';
import ThirdPartyLogin from '@/components/items/ThirdPartyLogin.vue';
import CitySearchInput from '@/components/items/CitySearchInput.vue';

const router = useRouter();

const firstName = ref('');
const lastName = ref('');
const email = ref('');
const languagePreference = ref('');
const selectedCity = ref(null);
const password = ref('');
const confirmPassword = ref('');
const acceptedTerms = ref(false);
const acceptedPrivacy = ref(false);
const error = ref('');
const successMessage = ref('');
const loading = ref(false);

const isCompany = ref(false);
const companyName = ref('');
const companyVAT = ref('');
const companyPhoneNumber = ref('');
const companyStreet = ref('');
const companyHouseNumber = ref('');
const selectedCompanyCity = ref(null);

function validateForm() {
  if (
    !firstName.value ||
    !lastName.value ||
    !email.value ||
    !languagePreference.value ||
    !password.value ||
    !confirmPassword.value
  ) {
    error.value = 'Gelieve alle verplichte velden in te vullen.';
    return false;
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'Wachtwoorden komen niet overeen.';
    return false;
  }

  if (!acceptedTerms.value || !acceptedPrivacy.value) {
    error.value = 'Je moet de algemene voorwaarden en privacy accepteren.';
    return false;
  }

  if (
    isCompany.value &&
    (!companyName.value ||
      !companyVAT.value ||
      !companyPhoneNumber.value ||
      !companyStreet.value ||
      !companyHouseNumber.value ||
      !selectedCompanyCity.value)
  ) {
    error.value = 'Gelieve alle bedrijfsgegevens in te vullen.';
    return false;
  }

  return true;
}

async function register() {
  if (loading.value) return;

  error.value = '';
  successMessage.value = '';

  if (!validateForm()) return;

  const normalizedEmail = String(email.value).toLowerCase();

  const registerData = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: normalizedEmail,
    password: password.value,
    confirmPassword: confirmPassword.value,
    languagePreference: languagePreference.value,
    cityId: selectedCity.value?.id || null,
    acceptedTerms: acceptedTerms.value,
    acceptedPrivacy: acceptedPrivacy.value,
    company: isCompany.value
      ? {
          companyName: companyName.value,
          companyVATNumber: companyVAT.value,
          companyPhoneNumber: companyPhoneNumber.value,
          companyStreet: companyStreet.value,
          companyHouseNumber: companyHouseNumber.value,
          companyPostalCode: selectedCompanyCity.value?.postalCode || '',
        }
      : null,
  };

  loading.value = true;

  try {
    await Api.registerUser(registerData);

    successMessage.value = 'Registratie gelukt. Controleer je e-mail voor de bevestigingscode.';

    await router.push({
      name: 'ConfirmEmail',
      query: {
        email: normalizedEmail,
      },
    });
  } catch (err) {
    console.error('Registratie fout:', err);
    error.value =
      err.message || 'Dit e-mailadres is waarschijnlijk al in gebruik, of er ging iets mis.';
  } finally {
    loading.value = false;
  }
}

function login() {
  router.push('/login');
}
</script>

<template>
  <main>
    <div class="portal">
      <div class="title">
        <h2>Welkom bij ImmoHabits</h2>
        <h5>Klaar voor slimmere productiviteit?</h5>
      </div>

      <form @submit.prevent="register">
        <div class="company-check">
          <div @click="isCompany = false" :class="{ active: !isCompany }">Consument</div>
          <div @click="isCompany = true" :class="{ active: isCompany }">Bedrijf</div>
        </div>

        <label for="firstName">Voornaam</label>
        <input
          type="text"
          name="firstName"
          v-model.trim="firstName"
          placeholder="Voornaam"
          required="required"
        />

        <label for="lastName">Naam</label>
        <input
          type="text"
          name="lastName"
          v-model.trim="lastName"
          placeholder="Achternaam"
          required="required"
        />

        <label for="email">Email</label>
        <input
          type="email"
          name="email"
          v-model.trim="email"
          placeholder="E-mailadres"
          required="required"
        />

        <label for="language">Taal</label>
        <select name="language" v-model="languagePreference" :disabled="loading">
          <option disabled selected value="">Kies een taal</option>
          <option value="Nederlands">Nederlands</option>
          <option value="Engels">Engels</option>
          <option value="Duits">Duits</option>
          <option value="Frans">Frans</option>
        </select>

        <label for="selectedCity">Gemeente of Postcode</label>
        <CitySearchInput v-model="selectedCity" placeholder="Gemeente of Postcode" />

        <label for="password">Wachtwoord</label>
        <input
          type="password"
          name="password"
          v-model="password"
          placeholder="Wachtwoord"
          required="required"
        />

        <label for="passwordConfirm">Wachtwoord bevestigen</label>
        <input
          type="password"
          name="passwordConfirm"
          v-model="confirmPassword"
          placeholder="Wachtwoord bevestigen"
          required="required"
          :disabled="loading"
        />

        <div v-if="isCompany" class="company-fields">
          <label for="companyName">Bedrijfsnaam</label>
          <input
            v-model.trim="companyName"
            name="companyName"
            type="text"
            placeholder="Bedrijfsnaam"
            :disabled="loading"
          />

          <label for="companyVAT">BTW-nummer</label>
          <input
            v-model.trim="companyVAT"
            name="companyVAT"
            type="text"
            placeholder="BTW-nummer"
            :disabled="loading"
          />

          <label for="companyPhoneNumber">Telefoonnummer</label>
          <input
            v-model.trim="companyPhoneNumber"
            name="companyPhoneNumber"
            type="tel"
            placeholder="Telefoonnummer"
            :disabled="loading"
          />

          <label for="companyStreet">Straat</label>
          <input
            v-model.trim="companyStreet"
            name="companyStreet"
            type="text"
            placeholder="Straat"
            :disabled="loading"
          />

          <label for="companyHouseNumber">Huisnummer</label>
          <input
            v-model.trim="companyHouseNumber"
            name="companyHouseNumber"
            type="text"
            placeholder="Huisnummer"
            :disabled="loading"
          />

          <label for="selectedCompanyCity">Gemeente of Postcode</label>
          <CitySearchInput v-model="selectedCompanyCity" placeholder="Gemeente of Postcode" />
        </div>

        <div class="conditions">
          <div>
            <label> Ik accepteer de algemene voorwaarden </label>
            <input type="checkbox" v-model="acceptedTerms" :disabled="loading" />
          </div>

          <div>
            <label> Ik accepteer het privacybeleid </label>
            <input type="checkbox" v-model="acceptedPrivacy" :disabled="loading" />
          </div>
        </div>

        <AppButton
          type="submit"
          :button="loading ? 'Loading...' : 'Registreren'"
          theme="dark"
          :disabled="loading"
          class="button"
        />

        <p v-if="error" class="error">{{ error }}</p>
      </form>

      <ThirdPartyLogin />

      <div class="login">
        <p>Heb je al een account?</p>
        <AppButton button="Log hier in" @click="login" theme="accent-outline"></AppButton>
      </div>
    </div>
  </main>
</template>

<style scoped>
main {
  background: var(--neutral-300);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.portal {
  flex: 1;
  padding: 4rem 5rem;
  display: flex;
  gap: 1rem;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
}

h2 {
  margin-bottom: 1rem;
}

h5 {
  font-weight: normal;
}

form {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  margin-top: 1.5rem;
}

form a {
  margin-top: 0.5rem;
}

input,
select {
  width: 100%;
  border: none;
  border-radius: 2rem;
  font: var(--body-normal);
  color: grey;
  background: var(--neutral-700);
  padding: 1rem;
}

.login {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.conditions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.conditions div {
  display: flex;
  justify-content: space-between;
  width: 20rem;
}

.conditions div input{
  width: fit-content;
}

.company-check {
  width: fit-content;
  display: flex;
  background: var(--neutral-700);
  border-radius: 2rem;
  margin-bottom: 1rem;
}

.company-check div {
  padding: 0.75rem 1.5rem;
  border-radius: 2rem;
  background: transparent;
  cursor: pointer;
}

.company-check div.active {
  background: var(--primary-900);
  color: var(--neutral-300);
}

.company-fields {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

a {
  color: black;
  font: var(--body-normal);
}

.error {
  color: var(--error-500);
  font-size: var(--body-normal);
}

.button {
  width: 100%;
}

@media screen and (max-width: 500px) {
  .portal {
    padding: 4rem 2rem;
  }
}
</style>
