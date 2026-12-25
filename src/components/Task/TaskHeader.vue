<script setup lang="ts">

    import ButtonComponent from "@/components/button.vue";
    import { Plus } from "@lucide/vue";
    defineProps<{
        title: string
    }>()
</script>
<template>
    <header class="bg-white border border-gray-100 rounded-2xl shadow-md">
        <div class="px-4 py-6 flex items-center justify-between border-b border-gray-100">
            <h1 class="text-base font-semibold text-gray-800">{{ title }}</h1>
            <ButtonComponent value="Add Task" variant="primary" buttonsize="medium" :icon="Plus" />
        </div>
        <section>
            <slot></slot>
        </section>
    </header>
</template>