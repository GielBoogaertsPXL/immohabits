<script setup></script>

<template>
  <section class="external">
    <p>Of ga verder via</p>
    <div class="line"></div>
    <div class="logos">
      <div class="logo">
        <img src="/img/google.svg" alt="google" />
      </div>
      <div class="logo">
        <img src="/img/apple.svg" alt="apple" />
      </div>
      <div class="logo">
        <img src="/img/facebook.svg" alt="facebook" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.external {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin: 1.5rem 0;
  color: var(--accent-500);
}

.line {
  width: 100%;
  height: 0.1rem;
  background: var(--accent-500);
}

.logos {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: 100%;
}

.logo {
  width: 17.5%;
  height: 2.5rem;
  border-radius: 0.5rem;
  border: 1px solid grey;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
