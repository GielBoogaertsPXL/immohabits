<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
  <div id="app">
    <RouterView />
  </div>
</template>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  width: 100%;
}
</style>
