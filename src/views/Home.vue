<script setup lang="ts">
    import headerComponent from "@/layouts/header.vue";
</script>

<template>
    <header>
        <headerComponent />
    </header>
    <main>
        <RouterLink to="/databinding" class="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Showing data and binding attributes
        </RouterLink>
    </main>
</template>