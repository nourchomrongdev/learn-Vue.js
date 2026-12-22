
<template>

    <TitleComponent :title="title" :description="description" />

    <img :src="imageUrl" alt="Product" />

    <button @click="toggleLoading" :disabled="isLoading"
        class="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
        {{ isLoading ? 'Loading...' : 'Submit' }}
    </button>

    <pre class="rounded-lg bg-gray-900 p-4 text-sm text-green-400 whitespace-pre-wrap break-words">
        <code>{{ code }}</code>
    </pre>

</template>

<script setup>
import { ref } from 'vue'
import TitleComponent from '@/layouts/title.vue'

const code = ` <img :src="imageUrl" alt="Product" />
                <button @click="toggleLoading" :disabled="isLoading"
                    {{ isLoading ? 'Loading...' : 'Submit' }}
                </button>`
const title = 'Binding Attributes'
const description = 'v-bind or : – Connects an HTML attribute to a Vue data value. This allows dynamic updates to the attribute when the data changes.'


const imageUrl = '/images/product.jpg'
const isLoading = ref(false)

async function toggleLoading() {
    if (isLoading.value) return

    isLoading.value = true

    try {
        await new Promise((resolve) => {
            setTimeout(resolve, 2000)
        })
    } finally {
        isLoading.value = false
    }
}
</script>
