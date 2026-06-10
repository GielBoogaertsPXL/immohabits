<script setup>
import AppButton from '@/components/icons/AppButton.vue';

import { ref } from 'vue';
import api from '@/services/api.services.js';
import router from '@/router/index.js';

const email = ref('');
const emailConfirm = ref('');
const message = ref('');
const error = ref('');
const loading = ref(false);

async function sendResetLink() {
  error.value = '';
  message.value = '';

  if (!email.value) {
    error.value = 'Vul je e-mailadres in.';
    return;
  }

  if (email.value !== emailConfirm.value) {
    error.value = 'E-mailadressen komen niet overeen.';
    return;
  }

  loading.value = true;

  try {
    await api.requestPasswordReset(email.value);
    message.value = 'Er is een mail verzonden';
    email.value = '';
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

function register() {
  router.push('/register');
}
</script>

<template>
  <main>
    <div class="portal">
      <div class="title">
        <h2>Nieuw wachtwoord aanvragen</h2>
      </div>

      <form @submit.prevent="sendResetLink">
        <label for="email">Email</label>
        <input
          type="email"
          name="email"
          v-model="email"
          placeholder="E-mailadres"
          required="required"
        />

        <label for="emailConfirm">Email bevestigen</label>
        <input
          type="email"
          name="emailConfirm"
          v-model="emailConfirm"
          placeholder="E-mailadres bevestigen"
          required="required"
        />

        <AppButton
          type="submit"
          :button="loading ? 'Bezig...' : 'Verstuur link'"
          theme="dark"
          :disabled="loading"
          class="button"
        />
      </form>

      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>

      <div class="register">
        <p>Nog geen account?</p>
        <AppButton button="Registreer je hier" @click="register" theme="accent-outline"></AppButton>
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
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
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
  gap: 0.8rem;
}

input {
  width: 100%;
  border: none;
  border-radius: 2rem;
  font: var(--body-normal);
  color: grey;
  background: var(--neutral-700);
  padding: 1rem;
}

a {
  color: black;
  font: var(--body-normal);
  margin-top: 0.5rem;
}

.register {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-top: 1rem;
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
