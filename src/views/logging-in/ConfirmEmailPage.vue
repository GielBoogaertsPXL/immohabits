<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import Api from '@/services/api.services.js';
import AppButton from '@/components/icons/AppButton.vue';
import router from '@/router/index.js';

const route = useRoute();
const loading = ref(true);
const success = ref(false);
const error = ref('');

onMounted(async () => {
  const token = route.query.token;

  if (!token) {
    error.value = 'Geen bevestigingstoken gevonden.';
    loading.value = false;
    return;
  }

  try {
    await Api.confirmEmail(token);
    success.value = true;
  } catch (err) {
    error.value = err.message || 'Er ging iets mis bij het bevestigen.';
  } finally {
    loading.value = false;
  }
});

function returnLogin() {
  router.push('/login');
}
</script>

<template>
  <main>
    <div class="portal">
      <div v-if="loading">
        <p>Bezig met bevestigen...</p>
      </div>

      <div v-else-if="success">
        <div class="title">
          <h2>E-mail bevestigd!</h2>
          <h5>Je account is succesvol bevestigd. Je kan nu inloggen.</h5>
        </div>
        <AppButton button="Ga naar login" theme="dark" @click="returnLogin" />
      </div>

      <div v-else>
        <div class="title">
          <h2>Bevestiging mislukt.</h2>
          <h5>{{ error }}</h5>
        </div>
        <AppButton class="button" button="Ga naar login" theme="dark" @click="returnLogin" />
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

.button {
  margin-top: 2rem;
}

@media screen and (max-width: 500px) {
  .portal {
    padding: 4rem 2rem;
    align-items: center;
  }

  .portal div {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
