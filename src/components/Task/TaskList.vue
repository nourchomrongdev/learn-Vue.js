<script setup lang="ts">
import TaskItem from './TaskItem.vue'
import type { Task } from '@/types/task'
import LoadingComponent from '../loading.vue'
import { defineProps, defineEmits } from 'vue'


defineProps<{
    tasks: Array<{
        id: number
        title: string
        dueDate: string
        category: string
        priority: 'High' | 'Medium' | 'Low'
        completed: boolean
    }>
    loading?: boolean
    titleMessage?: string
    loadingMessage?: string

}>()

const emit = defineEmits<{
    toggle: [id: number]
    edit: [task: Task]
    delete: [id: number]
}>()
</script>

<template>
    <section class="flex flex-col gap-3">

      
        <!-- Task Items -->
        <template v-if="tasks.length > 0">
            <TaskItem v-for="task in tasks" :key="task.id" :task="task" @toggle="emit('toggle', $event)" >
                <!-- Delete button / Edit button -->
                 <template #actions>
                   
                    <button @click="$emit('edit', task)" class="text-blue-500 hover:text-blue-700">
                        Edit
                    </button> 
                    <button @click="$emit('delete', task.id)" class="text-red-500 hover:text-red-700">
                        Delete
                    </button>
                </template>
            </TaskItem>

        </template>

        <!-- Empty state -->
        <section v-else class="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
            <div v-if="loading">
                <LoadingComponent :loadingmessage="loadingMessage" />
            </div>

            <div v-else>
            <h3 class="font-semibold text-gray-700">
                No tasks found
            </h3>

            <p class="mt-1 text-sm text-gray-400">
                {{ titleMessage || 'No tasks available at the moment.' }}
            </p>
            </div>
        </section>
    </section>
</template>
