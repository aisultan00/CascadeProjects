// client/src/store/ui.store.js

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Zustand store for UI state, like theme.
 * Persists the theme to localStorage.
 */
const useUIStore = create(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((state) => ({
        theme: state.theme === 'light' ? 'dark' : 'light',
      })),
    }),
    {
      name: 'ui-storage',
    }
  )
);

export default useUIStore;
