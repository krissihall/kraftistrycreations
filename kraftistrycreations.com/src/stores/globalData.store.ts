import { defineStore } from 'pinia';
import { ref } from 'vue';
import { productCategories } from '@/data/products';
import { isEmpty } from '@/helpers';
import type { EtsyProduct } from '@/types/ProductTypes';

export const useGlobalDataStore = defineStore('globalData', () => {
  const data = ref<any>();
  const loading = ref<boolean>(false);
  const necklaces = ref<EtsyProduct[]>();
  const bracelets = ref<EtsyProduct[]>();
  const suncatchers = ref<EtsyProduct[]>();
  const carSuncatchers = ref<EtsyProduct[]>();
  const resin = ref<EtsyProduct[]>();
  const ddDice = ref<EtsyProduct[]>();
  const earrings = ref<EtsyProduct[]>();
  const macrame = ref<EtsyProduct[]>();
  const jewelrySets = ref<EtsyProduct[]>();
  const sweaterWeatherNecklaces = ref<EtsyProduct[]>();

  const fetchGlobalData = async () => {
    loading.value = true;
    try {
      const response = await fetch('https://data.accentapi.com/feed/25680176.json?nocache=1781893252812');
      data.value = await response.json();
      sortData();
    } catch (error) {
      console.error('Failed to fetch global data:', error);
    } finally {
      loading.value = false;
    }
  }

  const sortData = () => {
    if (data.value && !isEmpty(data.value.posts) && data.value.posts instanceof Array) {
      necklaces.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'necklace';
        return productCategories.necklaces.includes(p.id)
      });
      bracelets.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'bracelet';
        return productCategories.bracelets.includes(p.id);
      });
      suncatchers.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'suncatcher';
        return productCategories.suncatchers.includes(p.id);
      });
      carSuncatchers.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'car suncatcher';
        return productCategories.carSuncatcher.includes(p.id);
      });
      resin.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'resin';
        return productCategories.resin.includes(p.id);
      });
      ddDice.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'd&d dice';
        return productCategories.ddDice.includes(p.id);
      });
      earrings.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'earrings';
        return productCategories.earrings.includes(p.id);
      });
      macrame.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'macrame';
        return productCategories.macrame.includes(p.id);
      });
      jewelrySets.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'jewelry set';
        return productCategories.jewelrySets.includes(p.id);
      });
      sweaterWeatherNecklaces.value = data.value.posts.filter((p: { category: string; id: any; }) => {
        p.category = 'sweater weather necklace';
        return productCategories.sweaterWeatherNecklaces.includes(p.id);
      });
    }
  }

  return {
    data,
    loading,
    necklaces,
    bracelets,
    suncatchers,
    carSuncatchers,
    resin,
    ddDice,
    earrings,
    macrame,
    jewelrySets,
    sweaterWeatherNecklaces,
    fetchGlobalData
  };
});
