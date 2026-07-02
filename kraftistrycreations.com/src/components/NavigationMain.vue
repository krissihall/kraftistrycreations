<script setup lang="ts">
const test = () => {
  console.log('Home clicked');
}
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-primary navigation">
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item ripple">
          <router-link class="nav-link active" aria-current="page" to="/" v-ripple-click="test()">Home</router-link>
        </li>
        <li class="nav-item ripple">
          <router-link class="nav-link" to="/products">Products</router-link>
        </li>
        <li class="nav-item ripple">
          <router-link class="nav-link" to="/about">About Me</router-link>
        </li>
        <li class="nav-item ripple">
          <router-link class="nav-link" to="/contact">Contact</router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

.navigation {
  display: flex;
}
</style>
