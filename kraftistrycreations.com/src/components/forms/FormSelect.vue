<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Option } from '@/types/FormTypes';
import { isEmpty, generateID } from '@/helpers';

interface Props {
  id: string,
  options: Option[] | null,
  name: string,
  label?: string,
  className?: string,
};

const props = defineProps<Props>();

const selectId = ref(`select_${generateID()}`);
const selectName = ref(`select_${generateID()}`);

onMounted(() => {
  if (!isEmpty(props.id)) {
    selectId.value =  props.id;
  }

  if (!isEmpty(props.name)) {
    selectName.value = props.name;
  }
});
</script>

<template>
  <div :class="`select-container ${className}`">
    <label v-if="!isEmpty(label)" class="form-label">{{ label }}</label>
    <select :id="selectId" :name="selectName" class="form-select">
      <option v-for="option in options" :key="option.id" :value="!isEmpty(option.id) ? option.id : option.name">
        {{ option.name }}
      </option>
    </select>
    <span class="arrow"></span>
  </div>
</template>

<style scoped lang="scss">
</style>
