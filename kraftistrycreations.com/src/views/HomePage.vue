<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useGlobalDataStore } from '@/stores/globalData.store';
import ProductCard from '@/components/ProductCard.vue';
import type { EtsyProduct } from '@/types/ProductTypes';
import SocialMedia from '@/components/SocialMedia.vue';

const etsyData: any = useGlobalDataStore();
const products = ref<EtsyProduct[]>(etsyData.loading ? [] : etsyData.data);
const featured = ref(null);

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

watch(
  () => etsyData.loading,
  (newData: any) => {
    if (!newData) {
      // Map, transform, or format your local ref here
      products.value = etsyData.data.posts;
      sortedFeatures();
    }
  },
  { immediate: true } // Triggers immediately if data is already in the store
)

onMounted(async () => {
  await etsyData.fetchGlobalData();
});
</script>

<template>
  <div class="home-container container-fluid">
    <h1 class="text-center">Kraftistry Creations</h1>
    <h2 class="text-center pb-3">Elegant & Fun Finds Made Just for You!</h2>
  </div>

  <div class="home-slideshow">
    <v-carousel aspect-ratio="4:1" :height="400" show-arrows="hover" cycle>
      <v-carousel-item src="/home/slides/necklaces.png" cover />
      <v-carousel-item src="/home/slides/bracelets.png" cover />
      <v-carousel-item src="/home/slides/resin.png" cover />
      <v-carousel-item src="/home/slides/suncatchers.png" cover />
    </v-carousel>
  </div>

  <div class="home-description container-fluid">
    <p class="tagline">
      Beautifully designed to add a touch of elegance and joy to your everyday outfits.
      Versatile pieces that can effortlessly transition from casual to formal occasions,
      making them perfect for any event.
    </p>
    <ul>
      <li><strong>Premium Quality</strong>: Handcrafted with love, each piece tells a story of artistry and dedication.</li>
      <li><strong>Design</strong>: Adorn yourself with jewelry that sparkles like sunlight, bringing warmth to every outfit.</li>
      <li><strong>Key Feature</strong>: Unique resin art creations capture the beauty of nature, making every piece a conversation starter.</li>
      <li><strong>Use Cases</strong>: Perfect for gifting or treating yourself on special occasions; ideal for friends who appreciate handmade treasures.</li>
      <li><strong>Unique Edge</strong>: Each item is one-of-a-kind, ensuring you wear something truly special and personal.</li>
    </ul>
  </div>

  <v-parallax src="/images/cherry-blossom-suncatcher.png" height="350" />

  <div class="featured-products-container mt-4">
    <div class="container-fluid">
      <h2>Featured Products</h2>
    </div>
    <div class="features-container">
      <div class="container-fluid">
        <v-slide-group
          v-model="featured"
          selected-class="bg-success"
          show-arrows
        >
          <v-slide-group-item
            v-for="feature in featuredProducts"
            :key="feature.id"
            v-slot="{ isSelected, selectedClass }"
          >
            <ProductCard :className="`ma-4 ${selectedClass}`" :isSelected="isSelected" :product="feature" />
          </v-slide-group-item>
        </v-slide-group>
      </div>
    </div>
  </div>

  <div class="shop-container">
    <div class="container-fluid pt-4">
      <h2>Shop</h2>
    </div>
    <div class="content-bg mb-4">
      <div class="container-fluid pt-4 pb-4">
        <p class="mb-4">
          Come check out <a href="https://www.vividvibesboutique.com/" target="_blank" title="Vivid Vibes Boutique">Vivid Vibes Boutique</a>
          to see items in person! There are a ton of AMAZING hand-made goods available for purchase including baked goods, jewelry, clothing,
          &amp; a large range of tallow products from local <a href="https://bonnerfarmsbeef.com/" target="_blank" title="Bonner Farms">Bonner Farms</a>.
        </p>
        <div class="logos">
          <a href="https://www.vividvibesboutique.com/" class="shop" target="_blank" title="Vivid Vibes Boutique">
            <img src="/logos/vivid-vibes.avif" alt="Vivid Vibes Boutique" />
          </a>
          <a href="https://kraftistrycreations.etsy.com" class="shop" target="_blank" title="Etsy Kraftistry Creations">
            <img src="/logos/etsy-logo.svg" alt="Etsy Kraftistry Creations" />
          </a>
        </div>
      </div>
    </div>
  </div>

  <v-parallax src="/images/peyote-bracelets.png" height="350" />
  <SocialMedia />
</template>

<style scoped lang="scss">
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

.home-container {
  background: v.$content-bg;
  border-top-left-radius: f.rem-calc(16);
  border-top-right-radius: f.rem-calc(16);
  padding-top: f.rem-calc(20);
  margin-bottom: f.rem-calc(20);
}

.home-description {
  background-color: v.$content-bg;
  border-bottom-left-radius: f.rem-calc(16);
  border-bottom-right-radius: f.rem-calc(16);
  padding: f.rem-calc(20) f.rem-calc(12);
  margin: f.rem-calc(20) auto;

  .tagline {
    color: v.$secondary;
    font-size: f.rem-calc(20);
    font-weight: v.$font-weight-medium;
  }
}

.features-container {
  background: v.$content-bg;
  padding: f.rem-calc(20) f.rem-calc(12);
  margin-bottom: f.rem-calc(20);
}

.logos {
  align-items: center;
  display: flex;
  flex-direction: row;
  gap: f.rem-calc(40);
  justify-content: flex-start;

  .shop {
    height: 100%;
    width: f.rem-calc(286);
  }
}
</style>
