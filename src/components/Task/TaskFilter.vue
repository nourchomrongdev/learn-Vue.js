<script setup lang="ts">
import Button from '@/components/button.vue'

const filters = ['All Tasks', 'High Priority', 'Due Today']
const primary = 0
</script>

<template>
    <div class="flex items-center gap-2">
        <Button v-for="(filter, index) in filters" :key="filter" :value="filter" :variant="primary == index ? 'primary' : 'secondary'" buttonsize="small"
            @click="console.log(filter)" />
    </div>
</template>