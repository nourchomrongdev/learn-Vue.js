<script setup lang="ts">

import LoadingComponent from './loading.vue'

interface TableColumn {
    key: string
    label: string
}

// Define props
interface Props {
    columns: TableColumn[]
    data: Record<string, any>[]
    loading?: boolean
    error?: string | null
    loadingMessage?: string
    rowKey?: string
}

const props = withDefaults(defineProps<Props>(), {
    loading: false,
    error: null,
    loadingMessage: 'Loading data...',
    rowKey: 'id'
})

const emit = defineEmits<{
    retry: []
}>()

</script>

<template>
        <div class="overflow-x-auto rounded-lg border border-gray-200">

            <table class="w-full min-w-[600px] text-left text-sm">

                <!-- Table Header -->
                <thead class="bg-gray-100 text-gray-700">
                    <tr>
                        <th v-for="column in columns" :key="column.key" class="p-4 font-semibold">
                            {{ column.label }}
                        </th>
                    </tr>
                </thead>

                <tbody>

                    <!-- Loading -->
                    <tr v-if="loading">
                        <td :colspan="columns.length" class="p-6 text-center">
                            <LoadingComponent :loadingmessage="loadingMessage" />
                        </td>
                    </tr>

                    <!-- Error -->
                    <tr v-else-if="error">
                        <td :colspan="columns.length" class="rounded-lg bg-red-100 p-4 text-red-600">
                            {{ error }}
                            <button @click="emit('retry')" class="ml-2 underline font-medium">
                                Try again
                            </button>
                        </td>
                    </tr>

                    <!-- Data -->
                    <template v-else-if="data.length > 0">
                        <tr v-for="student in data" :key="student[rowKey]" class="border-t hover:bg-gray-50">
                            <td v-for="column in columns" :key="column.key" class="p-4">
                                <slot :name="`cell-${column.key}`" :row="student"  :value="student[column.key]">
                                    {{ student[column.key] ?? '-' }}
                                </slot>
                            </td>
                        </tr>
                    </template>

                    <!-- Empty -->
                    <tr v-else>
                        <td :colspan="columns.length" class="p-6 text-center text-gray-500">
                            No data found.
                        </td>
                    </tr>

                </tbody>

            </table>
        </div>
</template>
