<template>
  <v-container fluid class="billing-page">

    <!-- HEADER -->
    <v-card class="billing-header mb-3">
      <v-card-text class="d-flex align-center justify-space-between">
        <div class="d-flex align-center">
          <v-icon size="36" color="primary">mdi-cash-multiple</v-icon>
          <h2 class="ml-3">Billing Klinik</h2>
        </div>
        <small>{{ today }}</small>
      </v-card-text>
    </v-card>

    <!-- DROPDOWN MENU -->
    <v-card class="billing-menu mb-4">
      <v-toolbar density="compact" flat>
        <BillingDropdown
          label="Billing"
          icon="mdi-file-document"
          :items="billingMenu"
          @select="open"
        />

        <BillingDropdown
          label="Laporan"
          icon="mdi-chart-bar"
          :items="laporanMenu"
          @select="open"
        />

        <BillingDropdown
          label="Pengaturan"
          icon="mdi-cog"
          :items="settingMenu"
          @select="open"
        />
      </v-toolbar>
    </v-card>

    <!-- CONTENT -->
    <v-card class="billing-content">
      <router-view />
    </v-card>

  </v-container>
</template>

<script setup lang="ts">
import BillingDropdown from './components/BillingDropdown.vue'

const today = new Date().toLocaleDateString('id-ID')

const billingMenu = [
  { title: 'List Kunjungan', icon: 'mdi-account-clock', component: 'BillingVisit' },
  { title: 'Pembayaran', icon: 'mdi-cash-register', component: 'BillingPayment' },
  { title: 'Invoice', icon: 'mdi-receipt', component: 'BillingInvoice' },
]

const laporanMenu = [
  { title: 'Laporan Harian', icon: 'mdi-calendar', component: 'BillingDaily' },
  { title: 'Laporan Bulanan', icon: 'mdi-calendar-month', component: 'BillingMonthly' },
]

const settingMenu = [
  { title: 'Tarif', icon: 'mdi-currency-usd', component: 'BillingTarif' },
]

function open(item: any) {
  console.log('Open:', item.component)
}
</script>

<style scoped>
.billing-page {
  background: #f4f9fb;
  height: 100%;
}

.billing-header {
  background: #e0f2fe;
  border-radius: 14px;
}

.billing-menu {
  border-radius: 14px;
}

.billing-content {
  min-height: 60vh;
  border-radius: 14px;
}
</style>
