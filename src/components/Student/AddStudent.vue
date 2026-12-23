<script setup lang="ts">
import { ref } from 'vue'
import InputComponent from '@/components/inputmodal.vue'
import LabelComponent from '@/components/label.vue'
import SelectComponent from '@/components/select.vue'
import api from '@/services/api'

const props = defineProps<{
    modelValue: boolean
}>()

const emit = defineEmits<{
    'update:modelValue': [value: boolean]
    success: []
}>()

const loading = ref(false)
const error = ref<string | null>(null)

const student = ref({
    student_code: '',
    english_name: '',
    khmer_name: '',
    gender: ''
})

function closeModal() {
    emit('update:modelValue', false)
    error.value = null
}

async function addStudent() {
    try {

        loading.value = true
        error.value = null

        console.log('Loading started...')

        // if (
        //     !student.value.student_code ||
        //     !student.value.english_name ||
        //     !student.value.gender
        // ) {
        //     error.value = 'Please fill in all required fields.'
        //     return
        // }
        console.log('English Name:', student.value.english_name)
        console.log('All Data:', { ...student.value })
        await api.post('/students/add', student.value)

        console.log('Loading finished!')

        emit('success')
        closeModal()

    } catch (err: unknown) {
        console.error('Add Student Error:', err)
        error.value = 'Failed to add student.'

    } finally {
        loading.value = false
        console.log('Loading finished!')
    }
}

function CheckValues() {
    console.log('Student Code:', student.value.student_code)
    console.log('English Name:', student.value.english_name)
    console.log('Khmer Name:', student.value.khmer_name)
    console.log('Gender:', student.value.gender)
}

</script>

<template>
    <div v-if="props.modelValue" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        @click.self="closeModal">
        <section class="w-full max-w-2xl rounded-xl bg-white p-4 shadow-sm sm:p-6">

            <div class="mb-5 flex items-center justify-between">
                <h2 class="text-xl font-bold text-gray-800">
                    Add Student
                </h2>

                <button type="button" @click="closeModal" class="text-2xl text-gray-500">
                    &times;
                </button>
            </div>

            <form @submit.prevent="addStudent" class="flex flex-col gap-4">
                <fieldset :disabled="loading" class="space-y-4">
                    <div>
                        <LabelComponent>Student Code:</LabelComponent>
                        <InputComponent v-model="student.student_code" placeholder="Student code will be generated" />
                    </div>

                    <div>
                        <LabelComponent>Student Name:</LabelComponent>
                        <InputComponent v-model="student.english_name" placeholder="Enter English name" />
                    </div>

                    <div>
                        <LabelComponent>Khmer Name:</LabelComponent>
                        <InputComponent v-model="student.khmer_name" placeholder="Enter Khmer name" />
                    </div>

                    <div>
                        <LabelComponent>Gender:</LabelComponent>
                        <SelectComponent v-model="student.gender" :options="[
                            { value: 'Male', label: 'Male' },
                            { value: 'Female', label: 'Female' }
                        ]" />
                    </div>
                    <p>Live value: {{ student.student_code }}</p>
                    <p>Live value: {{ student.english_name }}</p>
                    <p>Live value: {{ student.khmer_name }}</p>
                    <p>Live value: {{ student.gender }}</p>

                    <button @click="CheckValues" type="button"
                        class="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700">
                        Check Values

                    </button>

                    <p v-if="error" class="text-sm text-red-600">
                        {{ error }}
                    </p>

                    <div class="flex justify-end gap-3">
                        <button type="button" @click="closeModal" class="rounded-lg border px-5 py-2.5">
                            Cancel
                        </button>

                        <button type="submit" :disabled="loading"
                            class="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
                            {{ loading ? 'Adding...' : 'Add Student' }}
                        </button>
                    </div>
                </fieldset>
            </form>
        </section>
    </div>
</template>
