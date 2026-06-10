<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/useAuthStore.js';
import AppButton from '@/components/icons/AppButton.vue';
import ThirdPartyLogin from '@/components/items/ThirdPartyLogin.vue';

const router = useRouter();

const email = ref();
const password = ref();
const error = ref('');
const loading = ref(false);
const auth = useAuthStore();

if (auth.isAuthenticated && auth.role === 'user') {
  router.push('/portal');
}

async function login() {
  if (!email.value || !password.value) {
    error.value = 'Vul alle velden in.';
    return;
  }

  loading.value = true;
  const cleanEmail = email.value.trim().toLowerCase();

  try {
    const user = await auth.loginUser(cleanEmail, password.value);

    if (user.role === 'user') {
      await router.push('/portal');
    } else {
      auth.logout();
      error.value = 'Je hebt geen toestemming om hier in te loggen.';
    }
  } catch (err) {
    console.error('Login error:', err);
    error.value = 'Ongeldige e-mail of wachtwoord';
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
        <h2>Welkom terug bij ImmoHabits</h2>
        <h3>Alles staat voor u klaar!</h3>
      </div>

      <form @submit.prevent="login">
        <label for="email">Email</label>
        <input type="email" v-model="email" placeholder="E-mailadres" required="required" />

        <label for="password">Wachtwoord</label>
        <input type="password" v-model="password" placeholder="Wachtwoord" required="required" />
        <p v-if="error" class="error">{{ error }}</p>

        <RouterLink :to="{ name: 'password' }">Wachtwoord vergeten?</RouterLink>

        <AppButton type="submit" button="Inloggen" theme="dark" :disabled="loading" class="login" />
      </form>

      <ThirdPartyLogin />

      <div class="register">
        <p>Nog geen account?</p>
        <AppButton
          class="button"
          button="Registreer je hier"
          @click="register"
          theme="accent-outline"
        ></AppButton>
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
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
}

h2 {
  margin-bottom: 1rem;
  font-weight: normal;
}

h3 {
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

input {
  width: 100%;
  border: none;
  border-radius: 2rem;
  font: var(--body-normal);
  color: grey;
  background: var(--neutral-700);
  padding: 1rem;
}

.register {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

a {
  color: black;
  font: var(--body-normal);
}

.button {
  margin: 0;
}

.login {
  width: 100%;
}

.error {
  color: var(--error-500);
  font-size: var(--body-normal);
}

@media screen and (max-width: 500px) {
  .portal {
    padding: 4rem 2rem;
  }
}
</style>
