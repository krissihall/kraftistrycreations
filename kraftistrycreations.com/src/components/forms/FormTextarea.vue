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

const textareaId = ref(`textarea_${generateID()}`);
const textareaName = ref(`textarea_${generateID()}`);

onMounted(() => {
  if (!isEmpty(props.id)) {
    textareaId.value =  props.id;
  }

  if (!isEmpty(props.name)) {
    textareaName.value = props.name;
  }
});
</script>

<template>
  <div :class="`form-textarea ${className}`">
    <label class="form-label">{{ label }}</label>
    <textarea :id="textareaId" :name="textareaName" class="form-control">{{ value }}</textarea>
  </div>
</template>

<style scoped lang="scss">
</style>
