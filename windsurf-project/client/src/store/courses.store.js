// client/src/store/courses.store.js

import { create } from 'zustand';

/**
 * Zustand store for managing courses state.
 */
const useCoursesStore = create((set) => ({
  courses: [],
  course: null,
  loading: false,
  error: null,

  setCourses: (courses) => set({ courses }),
  setCourse: (course) => set({ course }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));

export default useCoursesStore;
