<script setup lang="ts">
import TaskItem from './TaskItem.vue'

defineProps<{
    tasks: Array<{
        id: number
        title: string
        dueDate: string
        category: string
        priority: 'High' | 'Medium' | 'Low'
        completed: boolean
    }>
}>()

const emit = defineEmits<{
    toggle: [id: number]
}>()
</script>

<template>
    <div class="flex flex-col gap-3">
        <TaskItem
            v-for="task in tasks"
            :key="task.id"
            :task="task"
            @toggle="emit('toggle', $event)"
        />
    </div>
</template>