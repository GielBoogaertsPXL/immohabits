<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <header>
    <RouterLink class="logo" :to="{ name: 'home' }">
      <svg viewBox="0 0 1564.01 240.31">
        <path
          d="M287.66,1.13c-20.43-6.57-47.14,16.07-68.32,54.28-1.06-28.61-9.7-49.3-25.17-54.28-18.93-6.09-43.25,12.9-63.56,46.11-1.81-23.33-9.59-40.02-23-44.82C79.89-7.49,38.57,37.19,15.32,102.21-7.93,167.23-4.31,227.97,23.42,237.89c25.09,8.51,50.86-31.14,77.29-118.93-.33,1.26-.65,2.52-.97,3.78-5.88,23.6-8.21,45.9-7.21,64.6.71,13.38,3.13,24.92,7.17,33.78,4.22,9.25,10.21,15.59,17.89,18.06,20.43,6.57,47.14-16.07,68.31-54.27,1.06,28.6,9.7,49.3,25.17,54.28,28.03,9.01,67.89-36.96,89.04-102.7,21.15-65.74,15.57-126.34-12.46-135.35ZM94.63,184.11h-.17c.06-.1.12-.2.17-.3,0,.1,0,.2,0,.3ZM214.5,106.69c-3.78,2.43-7.27,5.25-10.43,8.41-5.91,5.91-10.63,12.99-13.8,20.86h0c-2.89,7.19-4.48,15.04-4.48,23.27,0-33.23-25.97-60.4-58.72-62.31-1.22-.07-2.45-.11-3.7-.11,1.26,0,2.5-.04,3.74-.11,15.75-.93,29.92-7.69,40.4-18.17,11.3-11.3,18.28-26.9,18.28-44.14,0,17.24,6.98,32.84,18.28,44.14.92.92,1.88,1.82,2.86,2.68,3.26,2.88,6.82,5.42,10.62,7.57,9.05,5.12,19.51,8.03,30.65,8.03-12.42,0-23.99,3.63-33.71,9.87Z"
          fill="var(--neutral-300)"
        />
        <text class="text" transform="translate(403.33 182.3)">
          <tspan x="0" y="0" fill="var(--neutral-300)">ImmoHabits</tspan>
        </text>
      </svg>
    </RouterLink>

    <nav>
      <div class="navigation">
        <RouterLink :to="{ name: 'product' }">Product</RouterLink>
        <RouterLink :to="{ name: 'prices' }">Prijzen</RouterLink>
        <RouterLink :to="{ name: 'about' }">Over ons</RouterLink>
        <RouterLink :to="{ name: 'contact' }">Contact</RouterLink>
      </div>
      <div class="account">
        <RouterLink :to="{ name: 'auth' }">
          <svg viewBox="0 0 25 32" fill="none">
            <path
              d="M23.5 30.5001C23.5 15.5 1.5 14.9998 1.5 30.5001"
              stroke="var(--primary-900)"
              stroke-width="3"
              stroke-linecap="round"
            />
            <circle cx="12.5" cy="8" r="6.5" stroke="var(--primary-900)" stroke-width="3" />
          </svg>
        </RouterLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--primary-900);
  padding: 1.5rem 5rem;
}

nav {
  width: fit-content;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.navigation {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.account {
  margin-top: 0.1rem;
}

.logo {
  display: flex;
  align-items: center;
}

.logo text {
  align-self: center;
}

.logo svg {
  height: 3rem;
}

.text {
  font:
    900 11rem var(--secondary-font),
    sans-serif;
}

a {
  text-decoration: none;
  color: var(--neutral-300);
  font: var(--body-large);
  font-weight: 600;
}

a:hover {
  text-decoration: underline;
}

nav svg {
  height: 2rem;
  background: white;
  border-radius: 50rem;
  aspect-ratio: 1;
  padding: 0.5rem;
}

@media (max-width: 900px) {
  header {
    flex-direction: column;
    align-items: flex-start;
  }

  nav {
    width: 100%;
    margin-top: 1.5rem;
    justify-content: space-between;
    gap: 2rem;
  }
}

@media (max-width: 500px) {
  header {
    padding: 1.5rem 2rem;
  }

  nav {
    flex-direction: column;
    gap: 1rem;
  }

  .navigation {
    margin-top: 1rem;
    gap: 1rem;
    align-self: flex-start;
  }

  .account {
    align-self: flex-start;
    margin-top: 0;
  }
}
</style>
