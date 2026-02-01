<template>
  <v-col cols="6" sm="4" md="3">
    <v-card
      class="billing-card"
      elevation="10"
      @click="$emit('click')"
    >
      <v-card-text class="text-center">
        <v-icon :color="color" size="46">{{ icon }}</v-icon>
        <div class="title mt-2">{{ title }}</div>
      </v-card-text>
    </v-card>
  </v-col>
</template>

<script setup>
defineProps({
  title: String,
  icon: String,
  color: String
})
</script>

<style scoped>
.billing-card {
  cursor: pointer;
  border-radius: 18px;
  backdrop-filter: blur(14px);
  background: rgba(255,255,255,0.85);
  transition: 0.25s;
}

.billing-card:hover {
  transform: translateY(-6px) scale(1.03);
}
.title {
  font-weight: 600;
}
</style>
