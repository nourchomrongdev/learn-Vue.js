<script setup lang="ts">
interface Option {
    value: string
    label: string
}

const model = defineModel<string>({ default: '' })

defineProps<{
    options: Option[]
}>()
</script>

<template>
    <select v-model="model" class="w-full rounded-lg border border-gray-300 px-3 py-2">
        <option value="" disabled>Select gender</option>

        <option v-for="option in options" :key="option.value" :value="option.value">
            {{ option.label }}
        </option>
    </select>
</template>