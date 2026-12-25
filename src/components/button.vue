<script setup lang="ts">
withDefaults(defineProps<{
    value?: string
    icon?: any
    iconColor?: string
    type?: 'button' | 'submit' | 'reset'
    variant?: 'primary' | 'secondary' | 'danger'
    buttonsize?: 'small' | 'medium' | 'large'
    disabled?: boolean
}>(), {
    type: 'button',
    variant: 'primary',
    buttonsize: 'medium',
    disabled: false
})

const emit = defineEmits<{
    click: [event: MouseEvent]
}>()
</script>

<template>
    <button :type="type" :disabled="disabled" @click="emit('click', $event)" :class="[
        'inline-flex items-center justify-center rounded-lg font-semibold transition',
        'disabled:cursor-not-allowed disabled:opacity-50',

        // Size
        buttonsize === 'small' && 'px-3 py-1.5 text-xs',
        buttonsize === 'medium' && 'px-4 py-2 text-sm',
        buttonsize === 'large' && 'px-6 py-3 text-base',

        // Variant
        variant === 'primary' && 'bg-blue-600 text-white hover:bg-blue-700',
        variant === 'secondary' && 'bg-gray-100 text-gray-700 hover:bg-gray-200',
        variant === 'danger' && 'bg-red-600 text-white hover:bg-red-700'
    ]">
        <component v-if="icon" :is="icon" :size="20" :class="['mr-2', iconColor]" />
        {{ value }}
    </button>
</template>