<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: Object,
    default: null,
  },
  placeholder: {
    type: String,
    default: 'Typ postcode of gemeente...',
  },
});

const emit = defineEmits(['update:modelValue']);

const searchQuery = ref('');
const results = ref([]);
const showDropdown = ref(false);
const loading = ref(false);
let debounceTimer = null;

watch(
  () => props.modelValue,
  (val) => {
    if (val && val.postalCode && val.cityName) {
      searchQuery.value = `${val.postalCode} - ${val.cityName}`;
    } else if (val && val.postalCode) {
      searchQuery.value = val.postalCode;
    } else if (val && val.cityName) {
      searchQuery.value = val.cityName;
    } else {
      searchQuery.value = '';
    }
  },
  { immediate: true, deep: true },
);

async function onInput() {
  const query = searchQuery.value;

  if (query.length < 2) {
    results.value = [];
    return;
  }

  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(async () => {
    loading.value = true;
    try {
      const response = await fetch(
        `https://localhost:7249/api/cities/search?query=${encodeURIComponent(query)}`,
      );
      if (response.ok) {
        results.value = await response.json();
      }
    } catch (error) {
      console.error('Zoekfout:', error);
      results.value = [];
    } finally {
      loading.value = false;
    }
  }, 300);
}

function selectCity(city) {
  searchQuery.value = `${city.postalCode} - ${city.cityName}`;
  results.value = [];
  showDropdown.value = false;
  emit('update:modelValue', city);
}

function onBlur() {
  setTimeout(() => {
    showDropdown.value = false;
  }, 150);
}
</script>

<template>
  <div class="city-search-wrapper">
    <input
      type="text"
      class="city-input"
      :placeholder="placeholder"
      v-model.trim="searchQuery"
      @input="onInput"
      @focus="showDropdown = true"
      @blur="onBlur"
      autocomplete="off"
    />
    <ul v-if="showDropdown && results.length > 0" class="city-dropdown">
      <li
        v-for="city in results"
        :key="city.id"
        class="city-option"
        @mousedown.prevent="selectCity(city)"
      >
        <span class="city-postal">{{ city.postalCode }}</span>
        <span class="city-name">{{ city.cityName }}</span>
      </li>
    </ul>
    <p
      v-if="showDropdown && searchQuery.length >= 2 && results.length === 0 && !loading"
      class="city-no-results"
    >
      Geen resultaten gevonden
    </p>
  </div>
</template>

<style scoped>
.city-search-wrapper {
  position: relative;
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

input:focus {
  border: none;
}

.city-dropdown {
  position: absolute;
  top: calc(100% + 0.25rem);
  left: 0;
  right: 0;
  background: var(--neutral-300);
  border-radius: 0.5rem;
  box-shadow: 0 0.5rem 1.5rem rgba(28, 64, 98, 0.12);
  z-index: 999;
  list-style: none;
  padding: 0.25rem 0;
  margin: 0;
  max-height: 13.5rem;
  overflow-y: auto;
}

.city-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 1rem;
  cursor: pointer;
  transition: background 0.15s;
}

.city-option:hover {
  background: var(--primary-100);
}

.city-postal {
  font: var(--body-normal);
  font-weight: 700;
  color: var(--primary-900);
  min-width: 48px;
}

.city-name {
  font: var(--body-normal);
  color: var(--text-body);
}

.city-no-results {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: var(--neutral-300);
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  font: var(--body-small);
  color: var(--text-body);
  font-style: italic;
  z-index: 999;
}
</style>
