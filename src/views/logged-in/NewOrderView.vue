<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { Calculator, CreditCard, User, MapPin } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/useAuthStore.js';
import Api from '@/services/api.services.js';

const emit = defineEmits(['placed', 'cancel']);

const auth = useAuthStore();

const tokens = ref(null);
const selectedPaymentMethod = ref('online');
const calculated = ref(false);
const loading = ref(false);
const errorMessage = ref('');
const showConfirmModal = ref(false);

const priceLoading = ref(false);
const priceError = ref('');
const unitPriceExclVat = ref(null);
const totalPriceExclVat = ref(null);

const billing = ref({ type: '', name: '', address: '' });

const tokenTable = [
  { id: 1, range: "0 - 50 foto's", tokens: 3 },
  { id: 2, range: "51 - 200 foto's", tokens: 4 },
  { id: 3, range: "201 - 500 foto's", tokens: 5 },
  { id: 4, range: "501 - 2500 foto's", tokens: 6 },
];

function getPriceIdByTokens(value) {
  if (!value || value < 1) return null;
  if (value <= 50) return 1;
  if (value <= 200) return 2;
  if (value <= 500) return 3;
  return 4;
}

function formatPrice(value) {
  if (value === null || value === undefined || isNaN(value)) return '€ 0,00';
  return new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR' }).format(value);
}

const price = computed(() => formatPrice(totalPriceExclVat.value));

watch(tokens, () => {
  calculated.value = false;
  unitPriceExclVat.value = null;
  totalPriceExclVat.value = null;
  priceError.value = '';
  errorMessage.value = '';
});

async function calculatePrice() {
  if (!tokens.value || tokens.value < 1) {
    calculated.value = false;
    unitPriceExclVat.value = null;
    totalPriceExclVat.value = null;
    priceError.value = '';
    return;
  }
  const priceId = getPriceIdByTokens(tokens.value);
  if (!priceId) {
    priceError.value = 'Geen geldige prijsconfiguratie gevonden.';
    return;
  }

  priceLoading.value = true;
  priceError.value = '';
  try {
    const dbPrice = await Api.getTokensPrice(priceId);
    const unit = Number(dbPrice);
    if (isNaN(unit)) throw new Error('Ongeldige prijs ontvangen van server');
    unitPriceExclVat.value = unit;
    totalPriceExclVat.value = unit * Number(tokens.value);
    calculated.value = true;
  } catch (err) {
    unitPriceExclVat.value = null;
    totalPriceExclVat.value = null;
    calculated.value = false;
    priceError.value = err?.message || 'Prijs kon niet worden opgehaald.';
  } finally {
    priceLoading.value = false;
  }
}

function loadBilling() {
  const firstName = auth.user?.firstName || '';
  const lastName = auth.user?.lastName || '';
  billing.value = {
    type: auth.user?.companyId ? 'Bedrijf' : 'Particulier',
    name: `${firstName} ${lastName}`.trim() || '-',
    address:
      auth.user?.userPostalCode && auth.user?.cityName
        ? `${auth.user.userPostalCode} ${auth.user.cityName}`
        : '-',
  };
}

function openConfirmModal() {
  if (!tokens.value || tokens.value < 1) {
    errorMessage.value = 'Geef een geldig aantal tokens op.';
    return;
  }
  if (totalPriceExclVat.value === null) {
    errorMessage.value = 'Bereken eerst de prijs voordat je de bestelling plaatst.';
    return;
  }
  errorMessage.value = '';
  showConfirmModal.value = true;
}

function closeConfirmModal() {
  showConfirmModal.value = false;
}

async function confirmOrder() {
  const userId = auth.user?.userId ?? auth.user?.id;
  if (!userId) {
    errorMessage.value = 'Gebruiker niet gevonden. Probeer opnieuw in te loggen.';
    return;
  }

  loading.value = true;
  errorMessage.value = '';
  showConfirmModal.value = false;

  try {
    const created = await Api.createBestelling({
      userId,
      tokens: tokens.value,
      unitPriceExclVat: unitPriceExclVat.value,
      price: totalPriceExclVat.value,
      paymentMethod: selectedPaymentMethod.value,
    });

    const newTokenAmount = (auth.user?.amountOfTokens ?? 0) + tokens.value;
    await Api.updateUser(userId, {
      firstName: auth.user.firstName,
      lastName: auth.user.lastName,
      email: auth.user.email,
      languagePreference: auth.user.languagePreference,
      amountOfTokens: newTokenAmount,
      cityId: auth.user.userCityId || null,
      roleId: auth.user.roleId,
      companyId: auth.user.companyId || null,
    });

    auth.user.amountOfTokens = newTokenAmount;
    localStorage.setItem('user', JSON.stringify(auth.user));

    emit('placed', created);
  } catch (err) {
    console.error('Order create error', err);
    errorMessage.value = err?.message || 'Bestelling kon niet geplaatst worden.';
  } finally {
    loading.value = false;
  }
}

function cancelOrder() {
  emit('cancel');
}

onMounted(() => {
  loadBilling();
});
</script>

<template>
  <div class="order-layout">
    <div class="order-card">
      <div class="form-group">
        <label class="section-label">Aantal tokens</label>
        <div class="token-row">
          <input
            v-model.number="tokens"
            type="number"
            min="1"
            class="token-input"
            placeholder="bv. 3"
          />
          <button
            class="calculate-btn"
            type="button"
            @click="calculatePrice"
            :disabled="priceLoading"
          >
            <Calculator :size="18" />
            <span>Bereken de prijs</span>
          </button>
        </div>
        <p class="helper-text">Geef het gewenste aantal tokens op</p>
      </div>

      <label class="section-label">Betaalmethode</label>
      <div class="payment-box">
        <label class="payment-option">
          <input v-model="selectedPaymentMethod" type="radio" value="online" />
          <span class="payment-content">
            <CreditCard :size="18" />
            <span>Online <span class="muted">(instant)</span></span>
          </span>
        </label>
        <label class="payment-option">
          <input v-model="selectedPaymentMethod" type="radio" value="cash" />
          <span class="payment-content">
            <CreditCard :size="18" />
            <span>Cash</span>
          </span>
        </label>
      </div>

      <p v-if="priceLoading" class="helper-text">Prijs wordt berekend...</p>
      <p v-if="priceError" class="error-text" role="alert">{{ priceError }}</p>

      <div v-if="calculated && !priceLoading" class="price-box">
        <span>Prijs excl. btw:</span>
        <strong>{{ price }}</strong>
      </div>

      <div class="actions">
        <button
          class="place-order-btn"
          type="button"
          :disabled="loading || !tokens || tokens < 1 || priceLoading || !calculated"
          @click="openConfirmModal"
        >
          <span v-if="!loading">Bestelling plaatsen</span>
          <span v-else>Bezig met plaatsen...</span>
        </button>
        <button class="cancel-link" type="button" @click="cancelOrder" :disabled="loading">
          Annuleren
        </button>
      </div>

      <p v-if="errorMessage" class="error-text" role="alert">{{ errorMessage }}</p>

      <div class="divider"></div>

      <div class="token-info-box">
        <h3>Tokens per rapport</h3>
        <div class="token-table">
          <div v-for="(item, index) in tokenTable" :key="index" class="token-table-row">
            <span>{{ item.range }}:</span>
            <span>{{ item.tokens }} Tokens</span>
          </div>
        </div>
      </div>
    </div>

    <aside class="billing-card">
      <h2>Facturatiegegevens</h2>
      <div class="billing-row">
        <div class="billing-label"><User :size="16" /><span>Type gebruiker</span></div>
        <span>{{ billing.type || '-' }}</span>
      </div>
      <div class="billing-row">
        <div class="billing-label"><User :size="16" /><span>Naam</span></div>
        <span>{{ billing.name || '-' }}</span>
      </div>
      <div class="billing-row">
        <div class="billing-label"><MapPin :size="16" /><span>Locatie</span></div>
        <span>{{ billing.address || '-' }}</span>
      </div>
    </aside>
  </div>

  <Transition name="fade">
    <div v-if="showConfirmModal" class="modal-overlay" @click.self="closeConfirmModal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Bestelling bevestigen</h3>
          <button class="x-btn" @click="closeConfirmModal">✕</button>
        </div>
        <div class="modal-body">
          <p class="confirm-question">Ben je zeker dat je de volgende bestelling wilt plaatsen?</p>
          <div class="confirm-summary">
            <div class="confirm-row">
              <span class="confirm-label">Aantal tokens</span>
              <span class="confirm-value">{{ tokens }}</span>
            </div>
            <div class="confirm-row">
              <span class="confirm-label">Prijs excl. BTW</span>
              <span class="confirm-value">{{ price }}</span>
            </div>
            <div class="confirm-row">
              <span class="confirm-label">BTW</span>
              <span class="confirm-value">21%</span>
            </div>
            <div class="confirm-row confirm-total">
              <span class="confirm-label">Totaal incl. BTW</span>
              <span class="confirm-value">{{ formatPrice(totalPriceExclVat * 1.21) }}</span>
            </div>
          </div>
          <p class="confirm-note">
            Na bevestiging worden de tokens onmiddellijk op je account gezet.
          </p>
        </div>
        <div class="modal-footer">
          <button class="btn-cancel" @click="closeConfirmModal" :disabled="loading">
            Annuleren
          </button>
          <button class="btn-confirm" @click="confirmOrder" :disabled="loading">
            {{ loading ? 'Bezig...' : 'Ja, bestelling plaatsen' }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.order-layout {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem;
  background: var(--primary-900);
}

.order-card,
.billing-card {
  width: 100%;
  background: var(--neutral-300);
  border-radius: 12px;
  padding: 1.5rem;
}

.section-label {
  display: block;
  font: var(--header-3-semibold);
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 2rem;
}

.token-row {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.token-input {
  width: 9rem;
  padding: 0.5rem 1rem;
  border: 1.5px solid var(--primary-900);
  border-radius: 0.5rem;
  font: var(--body-normal);
}

.calculate-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border: 1.5px solid var(--neutral-700);
  border-radius: 0.5rem;
  font: var(--body-normal);
  font-weight: 500;
  cursor: pointer;
  background: var(--neutral-700);
}

.calculate-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.helper-text {
  margin-top: 0.55rem;
  font: var(--body-small);
}

.payment-box {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border: 1px solid var(--neutral-700);
  border-radius: 10px;
  padding: 1.25rem;
  margin-bottom: 1rem;
}

.payment-option {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.payment-option input {
  margin-right: 0.8rem;
}

.payment-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font: var(--body-normal);
}

.muted {
  color: #8b8b8b;
  font: var(--body-normal);
  margin-left: 0.25rem;
}

.price-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 1rem 0 0.25rem;
  padding: 0.75rem 0;
  font: var(--body-normal);
}

.actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
}

.place-order-btn {
  border: 1.5px solid var(--primary-900);
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--primary-900);
  color: var(--neutral-300);
  font: var(--body-normal);
  font-weight: 600;
  cursor: pointer;
}

.place-order-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.cancel-link {
  background: none;
  border: 1.5px solid var(--primary-900);
  color: var(--primary-900);
  border-radius: 0.5rem;
  font: var(--body-normal);
  padding: 0.5rem 1rem;
  cursor: pointer;
}

.cancel-link:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.divider {
  height: 1px;
  background: var(--primary-900);
  margin: 2rem 0;
}

.token-info-box {
  border: 1.5px solid var(--primary-900);
  border-radius: 0.5rem;
  padding: 1.25rem;
}

.token-info-box h3 {
  margin-bottom: 2.5rem;
  font: var(--header-4-semibold);
}

.token-table {
  display: flex;
  flex-direction: column;
}

.token-table-row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0;
  border-top: 1px solid var(--primary-900);
}

.token-table-row:first-child {
  border-top: none;
  padding-top: 0;
}

.billing-card h2 {
  display: block;
  font: var(--header-3-semibold);
  margin-bottom: 1.5rem;
}

.billing-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid #dddddd;
  font-size: 16px;
}

.billing-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}

.error-text {
  color: var(--error-500);
  margin-top: 0.75rem;
  font: var(--body-small);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal-content {
  background: white;
  border-radius: 20px;
  width: 90%;
  max-width: 460px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #edf2f7;
}
.modal-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 800;
  color: #1e293b;
}
.x-btn {
  background: none;
  border: none;
  font-size: 1.1rem;
  color: #94a3b8;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
}
.x-btn:hover {
  color: #ef4444;
  background: #fef2f2;
}

.modal-body {
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.confirm-question {
  margin: 0;
  font-size: 1rem;
  color: #1e293b;
  font-weight: 600;
}

.confirm-summary {
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #edf2f7;
  overflow: hidden;
}

.confirm-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 14px;
  border-bottom: 1px solid #edf2f7;
  font-size: 0.9rem;
}
.confirm-row:last-child {
  border-bottom: none;
}
.confirm-label {
  color: #64748b;
  font-weight: 500;
}
.confirm-value {
  font-weight: 700;
  color: #1e293b;
}

.confirm-total {
  background: var(--primary-100);
}
.confirm-total .confirm-label {
  color: var(--primary-900);
  font-weight: 700;
}
.confirm-total .confirm-value {
  color: var(--primary-900);
  font-size: 1rem;
}

.confirm-note {
  margin: 0;
  font-size: 0.82rem;
  color: #64748b;
  font-style: italic;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 24px;
  border-top: 1px solid #edf2f7;
}

.btn-cancel {
  padding: 9px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  color: #64748b;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}
.btn-cancel:hover {
  background: #f8fafc;
}
.btn-cancel:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-confirm {
  padding: 9px 20px;
  border: none;
  border-radius: 8px;
  background: var(--primary-900);
  color: white;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s;
}
.btn-confirm:hover {
  opacity: 0.88;
}
.btn-confirm:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 980px) {
  .order-layout {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 640px) {
  .order-layout {
    padding: 16px;
  }
  .token-row,
  .actions {
    flex-direction: column;
    align-items: stretch;
  }
  .token-input,
  .calculate-btn,
  .place-order-btn {
    width: 100%;
  }
}
</style>
