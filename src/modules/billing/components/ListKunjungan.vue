<template>
  <v-card>
    <v-card-title>List Kunjungan Pasien</v-card-title>
    <v-data-table
      :items="items"
      :headers="headers"
      density="compact"
    />
  </v-card>
</template>

<script setup lang="ts">
const headers = [
  { title: 'No RM', key: 'rm' },
  { title: 'Nama Pasien', key: 'nama' },
  { title: 'Tanggal', key: 'tanggal' },
  { title: 'Status', key: 'status' },
]

const items = [
  { rm: 'RM001', nama: 'Budi', tanggal: '2026-01-30', status: 'Belum Bayar' },
]
</script>
