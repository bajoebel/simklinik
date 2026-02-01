<template>
  <div class="login-bg"></div>
</template>

<style scoped>
.login-bg{
  position:fixed;
  inset:0;
  background:url('@/assets/background.jpg') center / cover no-repeat;
}
.login-bg::after{
  content:'';
  position:absolute;
  inset:0;
  background:rgba(0,0,0,.35);
}
</style>
