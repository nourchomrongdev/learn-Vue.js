<script setup lang="ts">
    import textInterpolation from "@/components/text_interpolation.vue";
    import vBind from "@/components/v-bind.vue";
    import headerComponent from "@/layouts/header.vue";
</script>


<template>
    <header>
        <headerComponent />
    </header>
        <section class="p-4">
            <textInterpolation />
            <vBind />
        </section>
</template>