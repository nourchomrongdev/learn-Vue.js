<script setup lang="ts">
    const props = defineProps<{
        loadingmessage?: string;
    }>();
</script>

<template>
    <div class="flex min-h-[200px] flex-col items-center justify-center gap-3">
        <div class="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600">
        </div>

        <p class="text-sm font-medium text-blue-600">
            {{ props.loadingmessage || 'Loading...' }}
        </p>
    </div>
</template>