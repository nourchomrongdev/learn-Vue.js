<script setup lang="ts">

import { defineProps } from 'vue';
import { ClipboardList } from '@lucide/vue';

const props = defineProps<{
    title: string;
}>();
</script>

<template>
    <header class="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] md:w-[90%] lg:w-[85%] xl:w-[80%] h-[70px] px-4 md:px-6 bg-white border border-gray-100 rounded-2xl shadow-md flex items-center justify-between">
        <!-- Left: Logo and title -->
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                <ClipboardList class="w-5 h-5" />
            </div>

            <h1 class="text-lg font-semibold text-gray-800">
                {{ props.title }}
            </h1>
        </div>

        <!-- Right: Actions -->
        <div class="flex items-center gap-4">
            <slot></slot>
        </div>
    </header>
</template>
