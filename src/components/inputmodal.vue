<script setup lang="ts">
const model = defineModel<string>({ default: '' })

defineProps<{
    placeholder?: string
    type?: string
}>()
</script>

<template>
    <input v-model="model" :placeholder="placeholder" :type="type || 'text'" class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500" />
</template>


