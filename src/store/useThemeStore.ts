import { create } from 'zustand'

type Theme = 'light' | 'dark' | 'auto'

type ThemeStore = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const savedTheme = localStorage.getItem('theme')

export const useThemeStore = create<ThemeStore>((set) => ({
  theme:
    savedTheme === 'dark' || savedTheme === 'auto'
      ? savedTheme
      : 'light',

  setTheme: (theme) => {
    localStorage.setItem('theme', theme)
    set({ theme })
  },
}))