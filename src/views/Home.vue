<script setup lang="ts">
    import headerComponent from "@/layouts/header.vue";
</script>

<template>
    <header>
        <headerComponent />
    </header>
    <main class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 p-4">
        <RouterLink to="/databinding" class="max-w-inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Showing data and binding attributes
        </RouterLink>
        <RouterLink to="/studentdashboard" class="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Student Dashboard
        </RouterLink>
        <RouterLink to="/todolistdashboard" class="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Todo List Dashboard
        </RouterLink>
    </main>
</template>