<script setup lang="ts">

import TitleComponent from "@/layouts/title.vue";

const title = "Text interpolation";
const description = "{{ }} – Displays data from Vue's JavaScript data inside HTML elements. The data is reactive, meaning that if the data changes, the HTML will automatically update to reflect the new value.";

const username = "Username";
const age = 22;

const code = `<h1>Hello, {{ username }}</h1>
            <p>Age: {{ age }}</p>`
</script>

<template>
    <TitleComponent :title="title" :description="description" />

    <h1>Hello, {{ username }}</h1>
    <p>Age: {{ age }}</p>

    <pre class="rounded-lg bg-gray-900 p-4 text-sm text-green-400 whitespace-pre-wrap break-words">
        <code>{{ code }}</code>
    </pre>
</template>