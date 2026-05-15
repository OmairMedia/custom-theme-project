<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { useTheme } from '~/composables/useTheme';

const {theme, setTheme, initTheme} = useTheme()

const themeCookie = useCookie('theme')
if(themeCookie.value) {
  theme.value = themeCookie.value as 'light' | 'dark'
}

onMounted(() => {
  initTheme()
})
</script> 