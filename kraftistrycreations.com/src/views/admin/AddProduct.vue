<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/api.composable';
import { isEmpty } from '@/helpers';
import type { Tag } from '@/types/ProductTypes';

const { data: categories, loading: catLoading, error: catError, execute: catExecute } = useApi();
const { data: materials, loading: matLoading, error: matError, execute: matExecute } = useApi();
const { data: tags, loading: tagLoading, error: tagError, execute: tagExecute } = useApi();

// The array that will hold the final list of tags
const selectedTags = ref([]);
// Tracks what the user is currently typing
const search = ref('');
const tagList = ref<Tag[]>([]);
const suggestedTagList = ref();

onMounted(async () => {
  await catExecute('/getCategories.php');
  await matExecute('/getMaterials.php');
  await tagExecute('/getTags.php');

  // let tagList: any[] = [];

  if (!isEmpty(tags) && !isEmpty(tags.value)) {
    let arr: any[] = [];
    tagList.value = tags.value;
    if (!isEmpty(tagList.value) && Array.isArray(tagList.value)) {
      arr = tagList.value.map(tag => tag.name);
    }
    suggestedTagList.value = arr;
  }
});
</script>

<template>
  <div class="add-product-container container-fluid">
    <h1>Add Product</h1>
    <v-row>
      <v-col>
        <v-text-field id="addProductName" name="name" label="Product Name" />
      </v-col>
      <v-col>
        <template v-if="!isEmpty(categories) && !catLoading">
          <v-select
            label="Category"
            name="category"
            :items="categories"
            itemTitle="name"
            itemValue="id" />
        </template>
        <template v-if="!isEmpty(catError)">
          {{ catError }}
        </template>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-textarea id="addProductDescription" name="description" label="Product Description" />
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-text-field id="addProductPrice" name="price" label="Price" />
      </v-col>
      <v-col>
        <v-text-field id="addProductStock" name="quantity" label="Quantity" />
      </v-col>
      <v-col>
        <v-text-field id="addProductLength" name="length" label="Length" />
      </v-col>
      <v-col>
        <v-text-field id="addProductWeight" name="weight" label="Weight" />
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-text-field id="addPrimaryColor" name="primaryColor" label="Primary Color" />
      </v-col>
      <v-col>
        <v-text-field id="addSecondaryColor" name="secondaryColor" label="Secondary Color" />
      </v-col>
    </v-row>
    <v-row class="pb-4">
      <v-col>
        <template v-if="!isEmpty(materials) && !matLoading">
          <v-select
            id="addMaterials"
            name="materials"
            label="Materials"
            :items="materials"
            itemValue="id"
            itemTitle="name"
            multiple />
        </template>
        <template v-if="!isEmpty(matError)">
          {{ matError }}
        </template>
      </v-col>
      <v-col>
        <template v-if="!isEmpty(tags) && !tagLoading">
          <v-combobox
            v-model="selectedTags"
            v-model:search="search"
            :items="suggestedTagList"
            label="Add or select tags"
            multiple
            chips
            closable-chips
            hide-selected
            persistent-hint
            hint="Type and press Enter, or select from the list"
          >
            <!-- Instruct the user on how to create a new tag -->
            <template v-slot:no-data>
              <v-list-item>
                <v-list-item-title>
                  No results matching "<strong>{{ search }}</strong>". Press <kbd>enter</kbd> to create a new tag.
                </v-list-item-title>
              </v-list-item>
            </template>
          </v-combobox>
        </template>
        <template v-if="!isEmpty(tagError)">
          {{ tagError }}
        </template>
      </v-col>
    </v-row>
  </div>
</template>

<style scoped lang="scss">
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

.add-product-container {
  background: v.$content-bg;
  padding-top: f.rem-calc(20);
}
</style>
