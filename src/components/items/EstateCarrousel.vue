<script setup>
import EstateCard from '@/components/items/EstateCard.vue';

defineProps({
  panden: {
    type: Array,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['open-pand']);
</script>

<template>
  <div class="carrousel-wrapper">
    <div v-if="!loading && panden.length === 0">Er zijn nog geen panden aangemaakt.</div>

    <section>
      <div class="carrousel">
        <EstateCard
          v-for="pand in panden"
          :key="pand.id"
          :pand="pand"
          @open-pand="$emit('open-pand', $event)"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.carrousel-wrapper {
  width: 100%;
  min-width: 0;
}

section {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  margin-top: 1.5rem;
}

.carrousel {
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
}

.carrousel::-webkit-scrollbar {
  display: none;
}
</style>
