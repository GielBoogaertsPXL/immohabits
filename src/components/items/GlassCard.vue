<script setup></script>

<template>
  <div>
    <slot></slot>
  </div>
</template>

<style scoped>
div {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  display: flex;
  flex-direction: column;
  justify-content: center;
}
</style>
