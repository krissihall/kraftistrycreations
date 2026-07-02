<script setup lang="ts">
import type { EtsyProduct } from '@/types/ProductTypes';

// Define the props using a generic type
defineProps<{
  product: EtsyProduct;
  className?: string;
  isSelected?: boolean;
}>();
</script>

<template>
  <v-card :class="['product', className]" variant="elevated">
    <a :href="product.link" target="_blank">
      <v-img :src="product.image" :alt="product.title" class="product-image" height="250" cover />
      <v-card-text class="product-text">
        <h3>{{ product.title }}</h3>
        <p class="product-price mb-0">{{ product.price }}</p>
      </v-card-text>
    </a>
  </v-card>
</template>

<style scoped lang="scss">
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;
@use "@/assets/scss/includes/mixins" as m;

.product {
  // background: v.$header-bg;
  // border: f.rem-calc(1) v.$secondary solid;
  // border-radius: f.rem-calc(8);
  display: flex;
  flex-direction: column;
  // padding: f.rem-calc(8);
  justify-content: space-between;
  margin: f.rem-calc(8);
  // max-width: f.rem-calc(250);
  // transition: background 0.5s ease-in-out;
  width: calc(50% - (f.rem-calc(8) * 2));

  a {
    display: inherit;
    flex-direction: column;
    height: 100%;
  }

  @include m.media-up('md') {
    width: calc(25% - (f.rem-calc(8) * 2));
  }

  @include m.media-up('xl') {
    width: calc(20% - (f.rem-calc(8) * 2));
  }
  
  .product-image {
    display: block;
    margin-bottom: f.rem-calc(8);
    max-height: f.rem-calc(250);
    width: 100%;
  }

  h3 {
    font-size: f.rem-calc(18) !important;
  }

  .product-text {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .product-price {
    align-self: flex-end;
    color: v.$secondary;
    font-size: f.rem-calc(24);
    font-weight: 700;
  }

  &:hover,
  &:focus,
  &:active {
    // background: f.tint-color(v.$secondary, 90%);
    background: f.tint-color(v.$primary, 90%);

    a {
      text-decoration: none;
    }
  }
}
</style>
