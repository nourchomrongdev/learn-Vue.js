<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import InputComponent from '@/components/inputmodal.vue'
import LabelComponent from '@/components/label.vue'
import SelectComponent from '@/components/select.vue'
import api from '@/services/api'

interface Student {
    id?: string | number
    student_code: string
    english_name: string
    khmer_name: string
    gender: string
}

const props = defineProps<{
    modelValue: boolean
    studentData?: Student | null
}>()

const emit = defineEmits<{
    'update:modelValue': [value: boolean]
    success: []
}>()
const isEditMode = computed(() => Boolean(props.studentData?.id))

const loading = ref(false)
const error = ref<string | null>(null)
const student_code_error = ref<string | null>(null)
const english_name_error = ref<string | null>(null)
const khmer_name_error = ref<string | null>(null)
const gender_error = ref<string | null>(null)

const student = ref<Student>({
    id: '',
    student_code: '',
    english_name: '',
    khmer_name: '',
    gender: ''
})

function closeModal() {
    emit('update:modelValue', false)
    error.value = null
}
function FormValidation() {
    student_code_error.value = null
    english_name_error.value = null
    khmer_name_error.value = null
    gender_error.value = null

    let isValid = true

    if (!student.value.student_code.trim()) {
        student_code_error.value = 'Student code is required.'
        isValid = false
    }

    if (!student.value.english_name.trim()) {
        english_name_error.value = 'English name is required.'
        isValid = false
    }

    if (!student.value.khmer_name.trim()) {
        khmer_name_error.value = 'Khmer name is required.'
        isValid = false
    }

    if (!student.value.gender) {
        gender_error.value = 'Gender is required.'
        isValid = false
    }

    return isValid
}

async function addStudent() {
    try {
        if (!FormValidation()) {
            return
        }
        if (isEditMode.value && !student.value.id) {
            error.value = 'Student ID is required for editing.'
            return
        }
        loading.value = true
        error.value = null

        if (isEditMode.value) {
            await api.patch(`/students/update/${student.value.id}`, student.value)
        } else {
            await api.post('/students/add', student.value)
        }

        emit('success')
        closeModal()
        if (!isEditMode.value) {
            resetForm()
        }

    } catch (err: unknown) {
        console.error(isEditMode.value ? 'Edit Student Error:' : 'Add Student Error:', err)
        error.value = isEditMode.value ? 'Failed to edit student.' : 'Failed to add student.'

    } finally {
        loading.value = false
        console.log('Loading finished!')

    }
}
function resetForm() {
    student.value = {
        id: '',
        student_code: '',
        english_name: '',
        khmer_name: '',
        gender: ''
    }
}

function CheckValues() {
    console.log('Student Code:', student.value.student_code)
    console.log('English Name:', student.value.english_name)
    console.log('Khmer Name:', student.value.khmer_name)
    console.log('Gender:', student.value.gender)
}
async function GenerateStudentCode() {
    try {
        const response = await api.get('/students/generate-code')

        student.value.student_code = response.data.data.student_code

    } catch (err) {
        console.error('Generate Code Error:', err)
        error.value = 'Failed to generate student code'
    }
}
function ClearValidationErrors() {
    student_code_error.value = null
    english_name_error.value = null
    khmer_name_error.value = null
    gender_error.value = null
}

watch(
    () => props.modelValue,
    (isOpen) => {
        if (!isOpen) {
            return
        }

        if (isEditMode.value && props.studentData) {
            student.value = { ...props.studentData }
            error.value = null
            ClearValidationErrors()
        } else {
            resetForm()
            GenerateStudentCode()
            ClearValidationErrors()
        }
    }
)

</script>

<template>
    <div v-if="props.modelValue" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        @click.self="closeModal">
        <section class="w-full max-w-2xl rounded-xl bg-white p-4 shadow-sm sm:p-6">

            <div class="mb-5 flex items-center justify-between">
                <h2 class="text-xl font-bold text-gray-800">
                    {{ isEditMode ? 'Edit Student' : 'Add Student' }}
                </h2>

                <button type="button" @click="closeModal" class="text-2xl text-gray-500">
                    &times;
                </button>
            </div>

            <form @submit.prevent="addStudent" class="flex flex-col gap-4">
                <fieldset :disabled="loading" class="space-y-4">
                    <div>
                        <LabelComponent>Student Code:</LabelComponent>
                        <InputComponent v-model="student.student_code"
                            :placeholder="isEditMode ? 'Existing student code' : 'Student code will be generated'"
                            readonly />
                        <p v-if="student_code_error" class="text-sm text-red-600">
                            {{ student_code_error }}
                        </p>
                    </div>

                    <div>
                        <LabelComponent>Student Name:</LabelComponent>
                        <InputComponent v-model="student.english_name" placeholder="Enter English name" />
                        <p v-if="english_name_error" class="text-sm text-red-600">
                            {{ english_name_error }}
                        </p>
                    </div>

                    <div>
                        <LabelComponent>Khmer Name:</LabelComponent>
                        <InputComponent v-model="student.khmer_name" placeholder="Enter Khmer name" />
                        <p v-if="khmer_name_error" class="text-sm text-red-600">
                            {{ khmer_name_error }}
                        </p>
                    </div>

                    <div>
                        <LabelComponent>Gender:</LabelComponent>
                        <SelectComponent v-model="student.gender" :options="[
                            { value: 'Male', label: 'Male' },
                            { value: 'Female', label: 'Female' }
                        ]" />
                        <p v-if="gender_error" class="text-sm text-red-600">
                            {{ gender_error }}
                        </p>
                    </div>
                    <!-- <p>Live value: {{ student.student_code }}</p>
                    <p>Live value: {{ student.english_name }}</p>
                    <p>Live value: {{ student.khmer_name }}</p>
                    <p>Live value: {{ student.gender }}</p> -->

                    <!-- <button @click="CheckValues" type="button"
                        class="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700">
                        Check Values

                    </button> -->

                    <p v-if="error" class="text-sm text-red-600">
                        {{ error }}
                    </p>

                    <div class="flex justify-end gap-3">
                        <button type="button" @click="closeModal" class="rounded-lg border px-5 py-2.5">
                            Cancel
                        </button>

                        <button type="submit" :disabled="loading"
                            class="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
                            {{ loading ? (isEditMode ? 'Saving...' : 'Adding...') : (isEditMode ? 'Save Changes' : 'Add Student') }}
                        </button>
                    </div>
                </fieldset>
            </form>
        </section>
    </div>
</template>
