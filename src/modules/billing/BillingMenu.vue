<template>
  <v-container fluid class="billing-bg fill-height">
    <v-row justify="center" align="center">
      <v-col cols="12" md="10" lg="8" xs="12">

        <BillingHeader />

        <v-row dense>
          <BillingCard
            v-for="item in menus"
            :key="item.title"
            :title="item.title"
            :icon="item.icon"
            :color="item.color"
            @click="open(item)"
          />
        </v-row>

      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import BillingHeader from './components/BillingHeader.vue'
import BillingCard from './components/BillingCard.vue'
import { useDesktopStore } from '@/stores/desktop'

const store = useDesktopStore()

const menus = [
  { title: 'List Kunjungan', icon: 'mdi-account-clock', color: 'cyan', component: 'BillingVisit' },
  { title: 'Pembayaran', icon: 'mdi-cash-register', color: 'green', component: 'BillingPayment' },
  { title: 'Invoice', icon: 'mdi-file-document', color: 'blue', component: 'BillingInvoice' },
  { title: 'Deposit', icon: 'mdi-wallet', color: 'orange', component: 'BillingDeposit' },
  { title: 'Asuransi', icon: 'mdi-hospital-box', color: 'purple', component: 'BillingInsurance' },
  { title: 'Laporan', icon: 'mdi-chart-bar', color: 'red', component: 'BillingReport' },
]

function open(item: any) {
  store.openWindow(item.title, item.component)
}
</script>

<style scoped>
.billing-bg {
  background: linear-gradient(135deg, #0aa2c0, #38bdf8);
}
</style>
