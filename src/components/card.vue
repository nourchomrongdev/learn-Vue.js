<script setup lang="ts">
    defineProps<{
        title?: string;
        value?: number;
        description?: string;
        icon?: any;
        iconColor?: string;
    }>();
</script>

<template>
  <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="mb-3 flex items-center justify-between">
      <p class="text-sm text-gray-500">{{ title }}</p>
      <component :is="icon" :size="24" :class="iconColor" />
    </div>

    <h2 class="text-3xl font-bold">{{ value }}</h2>

    <p class="mt-2 text-sm text-gray-500">
      {{ description }}
    </p>
  </div>
</template>