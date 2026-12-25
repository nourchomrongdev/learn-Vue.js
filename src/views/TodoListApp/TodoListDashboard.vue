<script setup lang="ts">
import TodoListHeader from '@/layouts/TodoListHeader.vue';
import CardComponent from '@/components/card.vue';
import TaskHeaderComponent from '@/components/Task/TaskHeader.vue';
import TaskFilterComponent from '@/components/Task/TaskFilter.vue';
import TaskListComponent from '@/components/Task/TaskList.vue';
import { SquareCheck, ClipboardCheck, Clock } from '@lucide/vue';
import api from '@/services/api.ts';

import type { Task } from '@/types/task.ts';
import { ref , onMounted} from 'vue';

const taskInfo = ref<Task[]>([])
const totalTasksCount = ref(0)

async function fetchTasks() {
      try {
        const response = await api.get('/tasks')
        taskInfo.value = response.data.data

    } catch (error) {
        console.error('Error fetching tasks:', error)
    }
    finally{

    }
}
async function totalTasks() {
    try {
        const response = await api.get('/tasks/total')
        return response.data.data.total;
    } catch (error) {
        console.error('Error fetching total tasks:', error);
        return 0;
    }finally{
        console.log('Total tasks fetched successfully : ', totalTasksCount.value)
    }
}

function toggleTask(id: number) {
    const task = taskInfo.value.find(task => task.id === id)

    if (task) {
        task.completed = !task.completed
    }
}
onMounted(async() => {
    fetchTasks();
    totalTasksCount.value = await totalTasks();
})

</script>
<template>
    <main class="min-h-screen w-full bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
        <TodoListHeader title="Todo List Dashboard" />
        <section class="mt-24 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <CardComponent title="Total Tasks" description="This is the first todo list." :value="totalTasksCount | 0"  
                :icon="ClipboardCheck" iconColor="text-green-500" />
            <CardComponent title="Completed Tasks" description="This is the second todo list." :value="3"
                :icon="SquareCheck" iconColor="text-green-500" />
            <CardComponent title="Pending Tasks" description="This is the third todo list." :value="2" :icon="Clock"
                iconColor="text-yellow-500" />
        </section>
        <section class="mt-8">
            <TaskHeaderComponent title="My Tasks">
                <TaskFilterComponent class="px-4 py-2" />
                <TaskListComponent class="mt-5 px-4 py-4" :tasks="taskInfo" @toggle="toggleTask" />
            </TaskHeaderComponent>
        </section>
    </main>

</template>