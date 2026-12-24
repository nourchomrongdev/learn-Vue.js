<script setup lang="ts">
defineProps<{
    value?: string
    type?: 'button' | 'submit' | 'reset'
}>()

const emit = defineEmits<{
    click: []
}>()
</script>

<template>
    <button :type="type" @click="emit('click')"
        class="mt-6 mb-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700">
        {{ value }}
    </button>
</template>