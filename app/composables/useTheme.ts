import { useDark, useToggle } from '@vueuse/core'

export const useTheme = () => {
    const theme = computed(() => isDark.value ? 'dark' : 'light')
    const isDark = useDark({
        storageKey: 'vueuse-color-scheme',
        valueDark: 'dark',
        valueLight: 'light',
    })

    const toggleTheme = useToggle(isDark)
    
 
    return { isDark, toggleTheme, theme }
}