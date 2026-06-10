<script setup>
import { computed } from 'vue';
import { useEstateStore } from '@/stores/useEstateStore.js';

const props = defineProps({
  pand: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['open-pand']);

const estateStore = useEstateStore();

const displayName = computed(() => estateStore.getPandName(props.pand));
const displayDescription = computed(() => estateStore.getPandDescription(props.pand));
const displayAddress = computed(() => estateStore.getPandAddress(props.pand));
const displayDate = computed(() => estateStore.getPandDate(props.pand));

function open() {
  emit('open-pand', props.pand);
}

function onMenuClick(event) {
  event.stopPropagation();
}
</script>

<template>
  <div class="pand-card" @click="open">
    <img src="/img/pand.avif" alt="" />

    <div class="pand-text">
      <h3 class="pand-name">{{ displayName }}</h3>

      <p class="pand-address" v-if="displayAddress">{{ displayAddress }}</p>

      <p class="pand-description" v-if="displayDescription">
        {{ displayDescription }}
      </p>

      <p class="pand-date" v-if="displayDate">
        {{ displayDate }}
      </p>
    </div>

    <button class="menu-button" type="button" aria-label="Meer opties" @click="onMenuClick">
      ⋯
    </button>
  </div>
</template>

<style scoped>
.pand-card {
  aspect-ratio: 1;
  width: 25%;
  min-width: 10rem;
  max-width: 25rem;
  display: flex;
  align-items: flex-end;
  border-radius: 1rem;
  color: var(--neutral-300);
  flex-shrink: 0;
  overflow: hidden;
  position: relative;
  border: 1px solid var(--neutral-700);
  cursor: pointer;
}

img {
  width: 100%;
  height: 100%;
}

.pand-text {
  position: absolute;
  padding: 0.5rem;
  color: black;
  background: var(--neutral-300);
  width: 100%;
}

.pand-name {
  font: var(--body-normal);
  white-space: nowrap;
}

.pand-address {
  margin: 0.25rem 0;
  font: var(--body-normal);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pand-description {
  margin-top: 0.25rem;
  font: var(--body-normal);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pand-date {
  margin: 0.25rem;
  font: var(--body-normal);
  color: black;
}

.menu-button {
  border: none;
  background: transparent;
  font-size: 20px;
  color: black;
  cursor: pointer;
}
</style>
