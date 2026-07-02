<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useGlobalDataStore } from '@/stores/globalData.store';
import ProductCard from '@/components/ProductCard.vue';
import type { EtsyProduct } from '@/types/ProductTypes';
import { categories } from '@/data/products';

const etsyData: any = useGlobalDataStore();
const products = ref<EtsyProduct[]>(etsyData.loading ? [] : etsyData.data);
const sortedProducts = ref<EtsyProduct[]>(products.value);
const bio = ref<any>(etsyData.loading ? [] : etsyData.data.bio);
const sortedProductLength = ref<number | string>(products.value.length);

const featuredArray: any = [
  '4384628616',
  '4389314431',
  '4424440731',
  '4366088434',
  '4370296966',
  '4392045428',
  '4392045428',
  '4398259723',
  '4398259723',
  '4370320964',
  '4492918881',
];

const sortedFeatures = () => {
  featuredProducts.value = etsyData.loading ? [] : products.value.filter(product => featuredArray.includes(product.id));
}
const featuredProducts = ref<EtsyProduct[] | []>([]);

const updateFilter = (cat: string) => {
  if (cat === 'necklaces') {
    sortedProducts.value = etsyData.necklaces;
    sortedProductLength.value = etsyData.necklaces.length;
  } else if (cat === 'bracelets') {
    sortedProducts.value = etsyData.bracelets;
    sortedProductLength.value = etsyData.bracelets.length;
  } else if (cat === 'earrings') {
    sortedProducts.value = etsyData.earrings;
    sortedProductLength.value = etsyData.earrings.length;
  } else if (cat === 'suncatchers') {
    sortedProducts.value = etsyData.suncatchers;
    sortedProductLength.value = etsyData.suncatchers.length;
  } else if (cat === 'car suncatchers') {
    sortedProducts.value = etsyData.carSuncatchers;
    sortedProductLength.value = etsyData.carSuncatchers.length;
  } else if (cat === 'jewelry sets') {
    sortedProducts.value = etsyData.jewelrySets;
    sortedProductLength.value = etsyData.jewelrySets.length;
  } else if (cat === 'sweater weather necklaces') {
    sortedProducts.value = etsyData.sweaterWeatherNecklaces;
    sortedProductLength.value = etsyData.sweaterWeatherNecklaces.length;
  } else if (cat === 'resin') {
    sortedProducts.value = etsyData.resin;
    sortedProductLength.value = etsyData.resin.length;
  } else if (cat === 'macrame') {
    sortedProducts.value = etsyData.macrame;
    sortedProductLength.value = etsyData.macrame.length;
  } else if (cat === 'd&d dice') {
    sortedProducts.value = etsyData.ddDice;
    sortedProductLength.value = etsyData.ddDice.length;
  } else if (cat === 'commissions') {
    sortedProducts.value = etsyData.commissions;
    sortedProductLength.value = etsyData.commissions;
  } else if (cat === 'all') {
    sortedProducts.value = products.value;
    sortedProductLength.value = products.value.length;
  }
};

watch(
  () => etsyData.loading,
  (newData: any) => {
    if (!newData) {
      // Map, transform, or format your local ref here
      products.value = etsyData.data.posts;
      bio.value = etsyData.data.bio;
      sortedFeatures();
    }
  },
  { immediate: true } // Triggers immediately if data is already in the store
)

onMounted(async () => {
  await etsyData.fetchGlobalData();
  sortedProducts.value = etsyData.data.posts;
  sortedProductLength.value = sortedProducts.value.length;
});
</script>

<template>
  <v-parallax src="/images/earrings.png" height="350" />
  <div class="products-container">
    <div class="content-bg pt-4 pb-2">
      <div class="container-fluid">
        <h1>Products</h1>
        <p class="mb-4">
          Below are items currently listed in my Etsy shop. Each link will open in a new window to give you more information about each item.
        </p>
      </div>
    </div>

    <div class="container-fluid pt-4 pb-4">
      <h2>Sort Products</h2>
      <div class="sort-buttons">
        <v-btn @click="updateFilter('all')">
          All
        </v-btn>
        <template v-for="category in categories" :key="category.id">
          <v-btn v-if="!category.isHidden" @click="updateFilter(category.name)">
            {{ category.name }}
          </v-btn>
        </template>
      </div>
    </div>

    <div class="container-fluid content-bg pt-2">
      <div class="products">
        <template v-if="sortedProducts.length" v-for="product in sortedProducts" :key="product.id">
          <ProductCard :product="product" />
        </template>
        <template v-else>
          <h3 class="no-products">
            No available products
          </h3>
        </template>
      </div>

      <p class="mb-3 text-center text-secondary">
        {{ sortedProductLength }} of {{ bio.number_of_products }} items
      </p>
      <p class="pb-4 text-center">
        <v-btn href="https://kraftistrycreations.etsy.com" target="_blank" size="x-large" variant="elevated">View More on Etsy!</v-btn>
      </p>
    </div>
  </div>
  <v-parallax src="/images/necklaces.png" height="350" />
</template>

<style lang="scss" scoped>
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;
@use "@/assets/scss/includes/mixins" as m;

.products-container {
  padding-top: f.rem-calc(20);
}

.content-bg {
  background: v.$content-bg;
}

.products {
  align-items: stretch;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: stretch;
  margin: 0 f.rem-calc(-8) f.rem-calc(24);
  padding-bottom: f.rem-calc(20);
}

.sort-buttons {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: f.rem-calc(8);
}

.no-products {
  color: v.$secondary;
  font-size: f.rem-calc(24);
  padding: f.rem-calc(20);
}
</style>
