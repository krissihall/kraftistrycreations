<script setup lang="ts">
import NavigationMain from './NavigationMain.vue';
</script>

<template>
  <header class="header">
    <div class="container-fluid d-flex flex-row justify-content-between align-items-end">
      <div class="logo">
        <router-link to="/">
          <img src="/logo.svg" alt="Kraftistry Creations Logo" class="img-responsive" width="100%" />
        </router-link>
      </div>
      <NavigationMain />
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

.logo {
  max-width: f.rem-calc(150);
}

.header {
  align-items: center;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}
</style>
