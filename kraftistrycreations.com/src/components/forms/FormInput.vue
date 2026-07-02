<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { isEmpty, generateID } from '@/helpers';

interface Props {
  id: string,
  name: string,
  label?: string,
  value?: string | number,
  className?: string,
};

const props = defineProps<Props>();

const inputId = ref(`input_${generateID()}`);
const inputName = ref(`input_${generateID()}`);

onMounted(() => {
  if (!isEmpty(props.id)) {
    inputId.value =  props.id;
  }

  if (!isEmpty(props.name)) {
    inputName.value = props.name;
  }
});
</script>

<template>
  <div :class="`input-container ${className}`">
    <label v-if="!isEmpty(label)" class="form-label">{{ label }}</label>
    <input :id="inputId" class="form-control" :name="inputName" :value="value" />
  </div>
</template>

<style scoped lang="scss">
</style>
