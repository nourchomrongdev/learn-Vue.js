<script setup lang="ts">
import TodoListHeader from '@/layouts/TodoListHeader.vue';
import CardComponent from '@/components/card.vue';
import ButtonComponent from '@/components/button.vue';
import TaskHeaderComponent from '@/components/Task/TaskHeader.vue';
import TaskFilterComponent from '@/components/Task/TaskFilter.vue';
import TaskListComponent from '@/components/Task/TaskList.vue';
import ConfirmPopupComponent from '@/components/confirmpopup.vue';
import { SquareCheck, ClipboardCheck, Clock, Plus } from '@lucide/vue';
import api from '@/services/api.ts';

import type { Task } from '@/types/task.ts';
import { ref, onMounted, computed } from 'vue';
import AddTask from '@/components/Task/AddTask.vue';


const isConfirmOpen = ref(false);
const taskToDelete = ref<Task | null>(null);
const taskInfo = ref<Task[]>([]);
const totalTasksCount = ref(0);

const loading = ref(false);
const isModalOpen = ref(false);
const selectedTask = ref<Task | null>(null);

const totalTasksCompletedCount = computed(
    () => taskInfo.value.filter(task => task.completed).length
)
const totalTasksPendingCount = computed(
    () => taskInfo.value.filter(task => !task.completed).length
)

async function fetchTasks() {
    try {
        loading.value = true;
        const response = await api.get('/tasks');
        taskInfo.value = response.data.data;

    } catch (error) {
        console.error('Error fetching tasks:', error);
    }
    finally {
        loading.value = false;
    }
}
async function totalTasks() {
    try {
        const response = await api.get('/tasks/total');
        return response.data.data.total;
    } catch (error) {
        console.error('Error fetching total tasks:', error);
        return 0;
    } finally {
        console.log('Total tasks fetched successfully : ', totalTasksCount.value);
    }
}

function toggleTask(id: number) {
    const task = taskInfo.value.find(task => task.id === id);

    if (task) {
        task.completed = !task.completed;
    }
}
function handleEdit(task: Task) {
    selectedTask.value = task;
    isModalOpen.value = true;
}

function handleAdd() {
    selectedTask.value = null;
    isModalOpen.value = true;
}
async function ConfirmDeleteTask() {
    const task = taskToDelete.value;
    if (!task) {
        return;
    }
    try {
        loading.value = true;
        await api.delete(`/tasks/delete/${task.id}`);
        await fetchTasks();
        await refreshTasks();
        isConfirmOpen.value = false;
        taskToDelete.value = null;
    } catch (error) {
        console.log('Delete Task :', error);

    } finally {
        loading.value = false;
    }
}
function requestDelete(id: number) {
    const task = taskInfo.value.find(task => task.id === id)
    if (!task) return

    taskToDelete.value = task
    isConfirmOpen.value = true
}
async function refreshTasks() {
    await fetchTasks();
    totalTasksCount.value = await totalTasks();
}
onMounted(async () => {
    await fetchTasks();
    totalTasksCount.value = await totalTasks();
})


</script>
<template>
    <main class="min-h-screen w-full bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
        <TodoListHeader title="Todo List Dashboard" />
        <section class="mt-24 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <CardComponent title="Total Tasks" description="This is the first todo list." :value="totalTasksCount | 0"
                :icon="ClipboardCheck" iconColor="text-green-500" />
            <CardComponent title="Completed Tasks" description="This is the second todo list." :value="totalTasksCompletedCount | 0"
                :icon="SquareCheck" iconColor="text-green-500" />
            <CardComponent title="Pending Tasks" description="This is the third todo list." :value="totalTasksPendingCount | 0"
                :icon="Clock" iconColor="text-yellow-500" />
        </section>
        <section class="mt-8">
            <TaskHeaderComponent title="My Tasks">
                <template #button>
                    <ButtonComponent @click="handleAdd" value="Add Task" variant="primary" buttonsize="medium"
                        :icon="Plus" />
                </template>
                <TaskFilterComponent class="px-4 py-2" />
                <TaskListComponent class="mt-5 px-4 py-4" :tasks="taskInfo" @toggle="toggleTask" @edit="handleEdit"
                    @delete="requestDelete" :loading="loading" />

            </TaskHeaderComponent>
        </section>

        <AddTask v-model="isModalOpen" :task-data="selectedTask" @success="refreshTasks" />
        <ConfirmPopupComponent :message="`Confirm Task Delete ${taskToDelete?.title ?? ''}?`"
            button-color1="bg-gray-300" button-color2="bg-blue-500" button-text1="Cancel" button-text2="Confirm"
            v-model="isConfirmOpen" @confirm="ConfirmDeleteTask">

        </ConfirmPopupComponent>
    </main>

</template>