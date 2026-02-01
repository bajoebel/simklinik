<template>
  <v-card class="login-card pa-8" elevation="16">
    <!-- LOGO -->
    <div class="logo-wrapper">
      <v-img :src="logo" width="80" height="80" contain />
    </div>

    <v-card-title class="text-center text-h6"> SIM Klinik </v-card-title>

    <v-text-field label="Username" variant="outlined" class="mt-4" />

    <v-text-field label="Password" type="password" variant="outlined" />

    <v-btn block color="primary" size="large" class="mt-4"> Login </v-btn>
  </v-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import logo from '@/assets/logo.png'
const emit = defineEmits(['login'])

const username = ref('')
const password = ref('')

const submit = () => {
  emit('login', {
    username: username.value,
    password: password.value,
  })
}
</script>

<style scoped>
.glass-card {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.85);
}
.login-card {
  width: 420px;
  max-width: 90vw;
  border-radius: 20px;

  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.9);
}

.logo-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 8px;
}
.login-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, rgba(0, 120, 255, 0.35), rgba(0, 200, 180, 0.35));
}
.login-bg > * {
  position: relative;
  z-index: 1;
}
</style>
