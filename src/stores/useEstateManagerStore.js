import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import Api from '@/services/api.services.js';
import { useAuthStore } from '@/stores/useAuthStore.js';
import { useEstateStore } from '@/stores/useEstateStore.js';

export const useEstateManagerStore = defineStore('estateManager', () => {
  const auth = useAuthStore();
  const estateStore = useEstateStore();

  const panden = ref([]);
  const loading = ref(false);
  const errorMessage = ref('');
  const searchText = ref('');

  const filteredPanden = computed(() => {
    const term = String(searchText.value).toLowerCase();
    if (!term) return panden.value;
    return panden.value.filter((pand) => {
      const text = [
        estateStore.getPandName(pand),
        estateStore.getPandDescription(pand),
        estateStore.getPandAddress(pand),
        estateStore.getPandPostalCode(pand),
        estateStore.getPandCity(pand),
        estateStore.getPandDate(pand),
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(term);
    });
  });

  async function loadPanden() {
    loading.value = true;
    errorMessage.value = '';
    try {
      if (auth.user?.userId || auth.user?.id) {
        panden.value = await Api.getPandenByUserId(auth.user.userId || auth.user.id);
      } else if (auth.user?.email) {
        panden.value = await Api.getPandenByUser(auth.user.email);
      } else {
        panden.value = [];
        errorMessage.value = 'Geen ingelogde gebruiker gevonden.';
      }
    } catch {
      errorMessage.value = 'Panden konden niet geladen worden.';
    } finally {
      loading.value = false;
    }
  }

  function mapFormDataToCreatePayload(formData) {
    return {
      name: formData.name || formData.naam || formData.propertyName || '',
      description:
        formData.description || formData.beschrijving || formData.propertyDescription || '',
      address: formData.address || formData.adres || formData.propertyStreet || '',
      postalCode: formData.postalCode || formData.postcode || '',
      city: formData.city || formData.stad || '',
    };
  }

  function mapFormDataToUpdatePayload(formData) {
    return {
      reportId: formData.reportId || formData.ReportId || formData.id,
      propertyName:
        formData.propertyName || formData.PropertyName || formData.name || formData.naam || '',
      propertyDescription:
        formData.propertyDescription ||
        formData.PropertyDescription ||
        formData.description ||
        formData.beschrijving ||
        '',
      propertyStreet:
        formData.propertyStreet ||
        formData.PropertyStreet ||
        formData.address ||
        formData.adres ||
        '',
      propertyHouseNumber:
        formData.propertyHouseNumber ||
        formData.PropertyHouseNumber ||
        formData.houseNumber ||
        formData.huisnummer ||
        '',
      propertyBox: formData.propertyBox || formData.PropertyBox || formData.box || '',
      propertyCityId: formData.propertyCityId || formData.PropertyCityId || null,
    };
  }

  async function savePand(formData, currentPand) {
    errorMessage.value = '';
    try {
      const id =
        formData.id ||
        formData.Id ||
        formData.reportId ||
        formData.ReportId ||
        estateStore.getPandId(currentPand);
      if (id) {
        await Api.updatePand(id, mapFormDataToUpdatePayload({ ...currentPand, ...formData }));
        await loadPanden();
        return panden.value.find((p) => estateStore.getPandId(p) === id) || currentPand;
      } else {
        await Api.createPandPrimary(mapFormDataToCreatePayload(formData));
        await loadPanden();
        return null;
      }
    } catch {
      errorMessage.value = 'Het pand kon niet opgeslagen worden.';
      throw new Error(errorMessage.value);
    }
  }

  async function deletePand(pand) {
    const id = estateStore.getPandId(pand);
    if (!id) {
      errorMessage.value = 'Geen geldig pand-ID gevonden.';
      return false;
    }
    try {
      await Api.deletePand(id);
      panden.value = panden.value.filter((item) => estateStore.getPandId(item) !== id);
      return true;
    } catch {
      errorMessage.value = 'Kon pand niet verwijderen.';
      return false;
    }
  }

  async function getPandById(id) {
    return await Api.getPandById(id);
  }

  return {
    panden,
    loading,
    errorMessage,
    searchText,
    filteredPanden,
    loadPanden,
    savePand,
    deletePand,
    getPandById,
  };
});
