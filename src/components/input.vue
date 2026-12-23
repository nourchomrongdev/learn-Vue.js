<script setup lang="ts">  
    const {title, placeholder, type} = defineProps({
        title: String,
        placeholder: String,
        type: String
    })
</script>
  
<template>
    <input type="{{ type }}" class="border border-gray-300 rounded-md p-2 w-full" placeholder="{{ placeholder }}" />
</template>