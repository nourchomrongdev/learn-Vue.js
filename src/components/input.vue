<script setup lang="ts">
defineProps<{
    title?: string;
    placeholder?: string;
    type?: string;
    vmodelValue?: string;
}>();
</script>

<template>
    <input :type="type || 'text'" class="border border-gray-300 rounded-md p-2 w-full" :placeholder="placeholder" :value="vmodelValue" />
</template>