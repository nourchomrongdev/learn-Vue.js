<script setup lang="ts">
    const { title, description } = defineProps({
        title: String,
        description: String
    })
</script>

<template>
    <h1 class="text-xl font-bold text-gray-700 ">{{ title }}</h1>
    <h2 class="text-lg font-semibold text-gray-700 ">
        {{ description }}
    </h2>
</template>