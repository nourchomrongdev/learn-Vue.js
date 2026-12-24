<script setup lang="ts">
const props = defineProps<{
    modelValue?: boolean
    loading?: boolean
    message?: string
    buttonText1?: string
    buttonText2?: string
    buttonColor1?: string
    buttonColor2?: string
}>()

const emit = defineEmits<{
    'update:modelValue': [value: boolean]
    confirm: []
}>()

function handleCancel() {
    if (props.loading) return // Prevent closing while loading
    emit('update:modelValue', false)
}
</script>

<template>
    <div v-if="props.modelValue" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        @click.self="handleCancel">
        <div class="w-96 rounded-lg bg-white p-6 shadow-lg">
            <p class="mb-4 text-lg font-semibold text-gray-800">
                {{ props.message }}
            </p>

            <div class="flex justify-end space-x-4">
                <!-- Cancel Button (disabled while loading) -->
                <button type="button" :disabled="props.loading" @click="handleCancel"
                    :class="`rounded px-4 py-2 text-gray-700 disabled:cursor-not-allowed disabled:opacity-50 ${props.buttonColor1 || 'bg-gray-300'}`">
                    {{ props.buttonText1 || 'Cancel' }}
                </button>

                <!-- Confirm Button (shows loading state & disabled) -->
                <button type="button" :disabled="props.loading" @click="emit('confirm')"
                    :class="`rounded px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50 ${props.buttonColor2 || 'bg-blue-500'}`">
                    {{ props.loading ? 'Deleting...' : (props.buttonText2 || 'Confirm') }}
                </button>
            </div>
        </div>
    </div>
</template>
