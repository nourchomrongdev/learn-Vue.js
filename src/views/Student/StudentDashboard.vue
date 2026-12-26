<script setup lang="ts">
import CardComponent from "@/components/card.vue";
import StudentLayout from "@/layouts/StudentLayout.vue";
import ButtonComponent from "@/components/button.vue";
import InputComponent from "@/components/input.vue";
import SelectComponent from "@/components/select.vue";
import AddStudent from "@/components/Student/AddStudent.vue";
import ConfirmPopupComponent from "@/components/confirmpopup.vue";
import api from "@/services/api.ts";
import { ref, onMounted } from "vue";
import { UsersRound, BarChart, BookOpen } from "@lucide/vue";


const isModalOpen = ref(false);
const selectedStudent = ref<Student | null>(null);
const isConfirmOpen = ref(false);
const studentToDelete = ref<Student | null>(null);
const selectedGender = ref('All');
const searchQuery = ref('');
const deleteLoading = ref(false);

interface Student {
    id: number;
    student_code: string;
    english_name: string;
    khmer_name: string;
    gender: string;
}
const students = ref<Student[]>([]);
const totalStudentsCount = ref(0);
const loading = ref(false);
const error = ref<string | null>(null);
const studentInfo = ref<Student[]>([]);
const columns = [
    { key: 'student_code', label: 'Student Code' },
    { key: 'english_name', label: 'Student Name' },
    { key: 'khmer_name', label: 'Student Name (Khmer)' },
    { key: 'gender', label: 'Gender' },
    { key: 'actions', label: 'Actions' }
]

async function fetchStudents() {
    loading.value = true;
    error.value = null;

    try {
        const response = await api.get("/students");
        studentInfo.value = response.data.data;
        filterStudents();

    } catch (err) {

        error.value = 'Failed to fetch students';
        console.error(err);

    } finally {
        loading.value = false;
    }
}
function filterStudents() {
    const query = searchQuery.value.trim().toLowerCase();
    students.value = studentInfo.value.filter((student) => {
        const matchesGender = selectedGender.value === 'All' || student.gender === selectedGender.value;
        const matchesQuery = !query || [
            student.student_code,
            student.english_name,
            student.khmer_name
        ].some((value) => value.toLowerCase().includes(query));

        return matchesGender && matchesQuery;
    });
}

function searchStudents(query: string) {
    searchQuery.value = query;
    filterStudents();
}

async function totalStudents() {
    try {
        const response = await api.get("/students/total");
        return response.data.total;
    } catch (err) {
        console.error(err);
        return 0;
    }
}
async function ConfirmDeleteStudent() {
    const student = studentToDelete.value;
    if (!student) {
        return;
    }
    try {
        deleteLoading.value = true;
        await api.delete(`/students/delete/${student.id}`);
        await fetchStudents();
        isConfirmOpen.value = false;
        studentToDelete.value = null;
    } catch (error) {
        console.log('Delete Student :', error);
    } finally {
        deleteLoading.value = false
    }

}

function handleEdit(student: Student) {
    selectedStudent.value = student;
    isModalOpen.value = true;
}
function handleAdd() {
    selectedStudent.value = null;
    isModalOpen.value = true;
}

function handleDelete(student: Student) {
    studentToDelete.value = student;
    isConfirmOpen.value = true;
}
onMounted(async () => {
    await fetchStudents();
    totalStudentsCount.value = await totalStudents();
});

</script>

<template>
    <StudentLayout>
        <!-- Dashboard Cards -->
        <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <CardComponent title="Total Students" :value="totalStudentsCount" description="Number of students enrolled"
                :icon="UsersRound" />

            <CardComponent title="Average Grade" :value="0" description="Average grade of students" :icon="BarChart" />

            <CardComponent title="Courses Offered" :value="0" description="Number of courses available"
                :icon="BookOpen" />
        </section>
        <section class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mt-6">
            <InputComponent class="mt-4" placeholder="search student by code, name ...." @input="searchStudents(($event.target as HTMLInputElement).value)" />
            <SelectComponent class="mt-4 max-w-xs"  v-model="selectedGender" :options="[
                { value: 'All' , label: 'All' },
                { value: 'Male', label: 'Male' },
                { value: 'Female', label: 'Female' }
            ]" @change="filterStudents" />
        </section>
            <ButtonComponent @click="handleAdd" class="mt-4" value="+ Add Student" />
        <!-- Students Table -->
        <Table :columns="columns" :data="students" :loading="loading" :error="error" row-key="id"
            loading-message="Loading students..." @retry="fetchStudents">
            <template #cell-actions="{ row }">
                <div class="flex items-center gap-2">
                    <button type="button" @click="handleEdit(row)"
                        class="rounded bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-100">
                        Edit
                    </button>
                    <button type="button" @click="handleDelete(row)"
                        class="rounded bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100">
                        Delete
                    </button>
                </div>

            </template>
        </Table>

        <AddStudent v-model="isModalOpen" :student-data="selectedStudent" @success="fetchStudents" />

        <ConfirmPopupComponent :message="`Confirm Student Delete ${studentToDelete?.student_code ?? ''}?`"
            button-color1="bg-gray-300" button-color2="bg-blue-500" button-text1="Cancel" button-text2="Confirm"
            v-model="isConfirmOpen" @confirm="ConfirmDeleteStudent">

        </ConfirmPopupComponent>

    </StudentLayout>
</template>