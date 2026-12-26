<script setup lang="ts">
defineProps<{
    task: {
        id: number
        title: string
        dueDate: string
        category: string
        priority: 'High' | 'Medium' | 'Low'
        completed: boolean
    }
}>()

const emit = defineEmits<{
    (e: 'toggle', id: number): void
}>()

</script>
<template>
    <section class="flex items-center justify-between rounded-xl border-b border-gray-100 p-4 shadow-sm">
        <div class="flex items-center gap-3">
            <input type="checkbox" :checked="task.completed" @change="emit('toggle', task.id)" />

            <div>
                <h3 :class="{ 'line-through text-gray-400': task.completed }">
                    {{ task.title }}
                </h3>

                <p class="text-xs text-gray-400">
                    {{ task.dueDate }} · {{ task.category }}
                </p>
            </div>
        </div>
        <div class="ml-auto flex items-center gap-6">
            <span class="shrink-0 rounded-full px-3 py-1 text-xs" :class="task.priority === 'High'? 'bg-red-100 text-red-800': task.priority === 'Medium'? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'">
                {{ task.priority }}
            </span>

            <slot name="actions"></slot>
        </div>
    </section>
</template>