<template>
    <button v-if="outlined" class="btn-outline" :class="`btn-outline-${variant || 'default'}`" type="button"
        role="button">{{ text }}</button>
    <button v-else class="btn" :class="`btn-${variant || 'default'}`" type="button" role="button">{{ text }}</button>
</template>

<script setup lang="ts">
type buttonTypes = 'primary' | 'secondary' | 'success' | 'danger' | 'warning'

defineProps<{
    text: string
    variant?: buttonTypes
    outlined?: boolean
}>()
</script>
