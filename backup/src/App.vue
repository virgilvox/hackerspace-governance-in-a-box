<template>
  <AppLayout>
    <router-view />
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/components/layout/AppLayout.vue'
</script>

<style lang="scss">
@import '@/styles/main.scss';

#app {
  min-height: 100vh;
}
</style>