<template>
  <v-menu offset-y>
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        variant="text"
        class="menu-btn"
      >
        <v-icon start>{{ icon }}</v-icon>
        {{ label }}
        <v-icon end size="18">mdi-chevron-down</v-icon>
      </v-btn>
    </template>

    <v-list>
      <v-list-item
        v-for="item in items"
        :key="item.title"
        @click="$emit('select', item)"
      >
        <v-list-item-title>
          <v-icon start size="18">{{ item.icon }}</v-icon>
          {{ item.title }}
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup>
defineProps({
  label: String,
  icon: String,
  items: Array
})
</script>

<style scoped>
.menu-btn {
  color: #0f172a;
  font-weight: 500;
}
</style>
