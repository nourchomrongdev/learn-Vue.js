<script setup lang="ts">
import CardComponent from "@/components/card.vue";
import StudentLayout from "@/layouts/StudentLayout.vue";
import AddStudent from "@/components/Student/AddStudent.vue";
import api from "@/services/api.ts";
import { ref, onMounted } from "vue";
import { UsersRound, BarChart, BookOpen } from "@lucide/vue";


const isModalOpen = ref(false);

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
const error = ref<string | null>(null)
const studentInfo = ref<any>(null);

const columns = [
    { key: 'student_code', label: 'Student Code' },
    { key: 'english_name', label: 'Student Name' },
    { key: 'khmer_name', label: 'Student Name (Khmer)' },
    { key: 'gender', label: 'Gender' }
]

async function fetchStudents() {
    loading.value = true;
    error.value = null;

    try {
        const response = await api.get("/students");
        students.value = response.data.data;
        studentInfo.value = response.data.data;

    } catch (err) {

        error.value = 'Failed to fetch students'
        console.error(err)

    } finally {
        loading.value = false;
    }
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


onMounted(async () => {
    await fetchStudents();
    totalStudentsCount.value = await totalStudents();
});

onMounted(() => {
    fetchStudents()
})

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

            <button @click="isModalOpen = true"
                class="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700 mb-4">
                + Add Student
            </button>

            <!-- Students Table -->
            <Table :columns="columns" :data="students" :loading="loading" :error="error" row-key="id"
                loading-message="Loading students..." @retry="fetchStudents" />

            <AddStudent v-model="isModalOpen" @success="fetchStudents" />



    </StudentLayout>
</template>