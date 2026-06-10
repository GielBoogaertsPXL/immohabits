<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import AppButton from '@/components/icons/AppButton.vue';
import router from '@/router/index.js';

const route = useRoute();
const email = computed(() => route.query.email || '');

function returnLogin() {
  router.push('/login');
}
</script>

<template>
  <main>
    <div class="portal">
      <div class="title">
        <h2>Controleer je email</h2>
        <h5>Je account is aangemaakt. Controleer je mailbox om je account te bevestigen.</h5>
      </div>

      <p v-if="email">
        Bevestigingsmail verzonden naar: <strong>{{ email }}</strong>
      </p>

      <AppButton button="Ga naar login" theme="dark" @click="returnLogin" />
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
