<script setup lang="ts">
import FooterMain from './components/FooterMain.vue';
import HeaderMain from './components/HeaderMain.vue';
</script>

<template>
  <HeaderMain />
  <main class="content-container">
    <router-view />
    <FooterMain />
  </main>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;
</style>
