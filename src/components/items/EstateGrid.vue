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
  <div>
    <div v-if="!loading && panden.length === 0">Er zijn nog geen panden aangemaakt.</div>

    <section>
      <div class="grid">
        <EstateCard
          v-for="pand in panden"
          :key="pand.id"
          :pand="pand"
          @open-pand="$emit('open-pand', $event)"
          class="card"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.grid {
  display: flex;
  gap: 1rem;
  width: 100%;
  flex-wrap: wrap;
  margin-bottom: 4rem;
}

.card {
  width: calc(20% - 12.8px);
}
</style>
