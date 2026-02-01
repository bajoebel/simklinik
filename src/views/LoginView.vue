<template>
  <v-app>
    <v-container fluid class="login-bg">
      <div class="bg-blur"></div>
      <LoginCard @login="doLogin" />
    </v-container>
  </v-app>
</template>

<script setup>
import LoginCard from '@/components/LoginCard.vue'


const doLogin = (payload) => {
  console.log('LOGIN:', payload)
  // axios.post('/login', payload)
}
</script>
<style scoped>
.login-wrapper{
  height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
}

.login-bg{
  position:fixed;          /* penting */
  inset:0;                 /* top:0 right:0 bottom:0 left:0 */

  display:flex;
  align-items:center;      /* center vertical */
  justify-content:center;  /* center horizontal */

  background-image:url('../assets/background.jpg');
  background-size:cover;
  background-position:center;
}

/* layer blur */
.bg-blur{
  position:absolute;
  inset:0;

  backdrop-filter: blur(12px);
  background: rgba(255,255,255,0.15);
  z-index:1;
}
.bg-blur{
  backdrop-filter: blur(14px);
  background: linear-gradient(
    120deg,
    rgba(0,120,255,.25),
    rgba(0,200,180,.25)
  );
}

/* pastikan card di atas blur */
.login-bg > *:not(.bg-blur){
  position:relative;
  z-index:2;
}
</style>
