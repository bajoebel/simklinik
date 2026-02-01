<template>
  <div class="billing-module">
    <!-- HEADER -->
    <!-- <div class="billing-header">
      <v-icon>mdi-cash</v-icon>
      <span>Billing Klinik</span>
    </div> -->

    <!-- MENU -->
    <v-tabs
      v-model="tab"
      bg-color="primary"
      dark
      align-tabs="start"
    >
      <v-tab value="dashboard">Dashboard</v-tab>
      <v-tab value="kunjungan">List Kunjungan</v-tab>
      <v-tab value="tagihan">Tagihan</v-tab>
      <v-tab value="pembayaran">Pembayaran</v-tab>
      <v-tab value="riwayat">Riwayat</v-tab>
      <v-tab value="laporan">Laporan</v-tab>
    </v-tabs>

    <!-- CONTENT -->
    <v-window v-model="tab" class="billing-content">
      <v-window-item value="dashboard">
        <BillingDashboard />
      </v-window-item>

      <v-window-item value="kunjungan">
        <ListKunjungan />
      </v-window-item>

      <v-window-item value="tagihan">
        <TagihanPasien />
      </v-window-item>

      <v-window-item value="pembayaran">
        <Pembayaran />
      </v-window-item>

      <v-window-item value="riwayat">
        <RiwayatPembayaran />
      </v-window-item>

      <v-window-item value="laporan">
        <LaporanBilling />
      </v-window-item>
    </v-window>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

import BillingDashboard from './components/BillingDashboard.vue'
import ListKunjungan from './components/ListKunjungan.vue'
import TagihanPasien from './components/TagihanPasien.vue'
import Pembayaran from './components/Pembayaran.vue'
import RiwayatPembayaran from './components/RiwayatPembayaran.vue'
import LaporanBilling from './components/LaporanBilling.vue'
const props = defineProps<{
  tab?: string
}>()

const tab = ref(props.tab || 'dashboard')

watch(
  () => props.tab,
  (v) => {
    if (v) tab.value = v
  },
  { immediate: true }
)
// const tab = ref('dashboard')
</script>

<style scoped>
.billing-module {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.billing-header {
  height: 48px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  font-weight: 600;
  background: #e3f2fd;
}

.billing-content {
  flex: 1;
  overflow: auto;
  padding: 16px;
}
</style>
