<template>
  <!-- <div class="bg-test"></div> -->
  <div class="desktop-bg"></div>
</template>
<script setup lang="ts">
// import bg from '@/assets/background.jpg'
</script>
<style scoped>
.bg-test {
  position: fixed;
  inset: 0;
  background: linear-gradient(135deg, #2196f3, #00e5ff);
  color: white;
  font-size: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 0;
}
/* .desktop-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
} */
.desktop-bg {
  position: fixed;
  inset: 0;
  z-index: 0;

  background-image: url('/walpaper/background.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>
