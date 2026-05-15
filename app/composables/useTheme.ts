import { useLocalStorage } from '@vueuse/core'

export const useTheme = () => {
    // Select A Theme Logic

    const theme = useLocalStorage('theme', 'light')

    const setTheme = (newTheme: 'light' | 'dark') => {
        // Client Side 
        if (process.client) {
          theme.value = newTheme
        }

        // Server Side - Use Cookie - SSR 
        const cookie = useCookie('theme', {
            maxAge: 60 * 60 * 24 * 365, // 1 year
            sameSite: 'lax'
        })
        cookie.value = newTheme
    }


    const initTheme = () => {
        if(process.client) {
            const stored = theme.value as 'light' | 'dark'
            if(stored) {
                setTheme(stored)
            }
        }
    }

    return {theme, setTheme, initTheme}
}