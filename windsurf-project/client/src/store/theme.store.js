// client/src/store/theme.store.js

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Zustand store for theme management.
 * Persists theme preference to localStorage.
 */
const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light', // 'light' or 'dark'

      setTheme: (theme) => {
        // Apply theme to document
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        set({ theme });
      },

      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          // Apply theme to document
          if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
          return { theme: newTheme };
        });
      },

      // Initialize theme on app load
      initializeTheme: () => {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = prefersDark ? 'dark' : 'light';
        
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        set({ theme });
      },
    }),
    {
      name: 'theme-storage', // name of the item in the storage
    }
  )
);

export default useThemeStore;
