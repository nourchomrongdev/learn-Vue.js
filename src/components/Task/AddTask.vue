<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import InputComponent from '@/components/inputmodal.vue'
import LabelComponent from '@/components/label.vue'
import SelectComponent from '@/components/select.vue'
import api from '@/services/api'

interface Task {
    id?: string | number;
    title?: string;
    due_date?: string;
    priority?: string;
    category?: string;
}
const emit = defineEmits<{
    'update:modelValue': [value: boolean];
    success: [];
}>()

const props = defineProps<{
    modelValue: boolean;
    taskData?: Task | null;
}>()

const title_error = ref<string | null>(null);
const due_date_error = ref<string | null>(null);
const priority_error = ref<string | null>(null);
const category_error = ref<string | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);

const task = ref<Task>({
    id: '',
    title: '',
    due_date: '',
    priority: '',
    category: ''
})

function validateForm() {
    title_error.value = null;
    due_date_error.value = null;
    priority_error.value = null;
    category_error.value = null;

    let isValid = true;

    if (!task.value.title?.trim()) {
        title_error.value = 'Task title is required.';
        isValid = false;
    }

    if (!task.value.due_date?.trim()) {
        due_date_error.value = 'Due date is required.';
        isValid = false;
    }

    if (!task.value.priority?.trim()) {
        priority_error.value = 'Priority is required.';
        isValid = false;
    }

    if (!task.value.category?.trim()) {
        category_error.value = 'Category is required.';
        isValid = false;
    }

    return isValid;
}
async function addTask() {


    try {
        if (!validateForm()) {
            return;
        }
        loading.value = true;
        error.value = null;

        await api.post('/tasks/add', task.value);
        emit('success');
        closeModal();

        resetForm();
        ClearVaildationErrors();

    } catch (err: unknown) {
        console.error('Error adding task:', error);
        error.value = 'Failed to add task.';
    } finally {
        loading.value = false;
        console.log('Add task operation completed.');
    }
}
function resetForm() {
    task.value = {
        id: '',
        title: '',
        due_date: '',
        priority: '',
        category: ''
    }
}
function ClearVaildationErrors() {
    title_error.value = null;
    due_date_error.value = null;
    priority_error.value = null;
    category_error.value = null;
}
function closeModal() {
    emit('update:modelValue', false);
    error.value = null;
    resetForm();
    ClearVaildationErrors();
}

watch(() => props.taskData,
    (isOpen) => {
        if (!isOpen) {
            return
        }
    })

</script>
<template>
    <div v-if="props.modelValue" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        @click.self="closeModal">
        <section class="w-full max-w-2xl rounded-xl bg-white p-4 shadow-sm sm:p-6">

            <div class="mb-5 flex items-center justify-between">
                <h2 class="text-xl font-bold text-gray-800">
                    <!-- {{ isEditMode ? 'Edit Student' : 'Add Student' }} -->
                    Add Task
                </h2>

                <button type="button" @click="closeModal" class="text-2xl text-gray-500">
                    &times;
                </button>
            </div>
            <form @submit.prevent="addTask" class="flex flex-col gap-4">
                <fieldset :disabled="loading" class="space-y-4">
                    <div>
                        <LabelComponent>Task Name</LabelComponent>
                        <InputComponent v-model="task.title" placeholder="Enter task name" />
                        <p v-if="title_error" class="text-red-500 text-sm">{{ title_error }}</p>
                    </div>
                    <div>
                        <LabelComponent>Due Date</LabelComponent>
                        <InputComponent v-model="task.due_date" type="datetime-local" placeholder="Select due date" />
                        <p v-if="due_date_error" class="text-red-500 text-sm">{{ due_date_error }}</p>
                    </div>
                    <div>
                        <LabelComponent>Category</LabelComponent>
                        <SelectComponent v-model="task.category" :options="[
                            { value: 'Work', label: 'Work' },
                            { value: 'Personal', label: 'Personal' },
                            { value: 'Shopping', label: 'Shopping' }
                        ]" placeholder="Select category" />
                        <p v-if="category_error" class="text-red-500 text-sm">{{ category_error }}</p>
                    </div>
                    <div>
                        <LabelComponent>Priority</LabelComponent>
                        <SelectComponent v-model="task.priority" :options="[
                            { value: 'High', label: 'High' },
                            { value: 'Medium', label: 'Medium' },
                            { value: 'Low', label: 'Low' }
                        ]" placeholder="Select priority" />
                        <p v-if="priority_error" class="text-red-500 text-sm">{{ priority_error }}</p>
                    </div>
                    <div class="flex justify-end gap-3">
                        <button type="button" @click="closeModal" class="rounded-lg border px-5 py-2.5">
                            Cancel
                        </button>

                    <button type="submit"
                        class="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
                        <!-- {{ isEditMode ? 'Update Task' : 'Add Task' }} -->
                        {{ loading ? 'Adding...' : 'Add Task' }}
                    </button>
                </div>
                </fieldset>
            </form>
        </section>
    </div>
</template>