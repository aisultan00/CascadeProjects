import { useEffect, useState, useCallback } from 'react';
import useAuth from './useAuth';
import { useParams } from 'react-router-dom';
import useCoursesStore from '../store/courses.store';
import coursesService from '../services/courses.service';

const useCourse = () => {
  const { id } = useParams();
  const { course, setCourse, setLoading, setError, loading, error } = useCoursesStore();
  const { user } = useAuth();
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Check enrollment from localStorage
  const checkEnrollmentFromStorage = useCallback((courseId, userId) => {
    try {
      const enrolledCourses = JSON.parse(localStorage.getItem('enrolled-courses') || '[]');
      const enrolled = enrolledCourses.includes(courseId) || enrolledCourses.includes(String(courseId));
      if (enrolled) {
        console.log('✓ Found enrollment in localStorage:', courseId);
      }
      return enrolled;
    } catch (err) {
      console.error('Error reading enrolled-courses from localStorage:', err);
      return false;
    }
  }, []);

  // Check enrollment from course data
  const checkEnrollmentFromCourse = useCallback((fetchedCourse, userId) => {
    if (!userId || !fetchedCourse?.students) {
      console.log('Missing userId or students:', { userId, hasStudents: !!fetchedCourse?.students });
      return false;
    }
    
    const userIdStr = String(userId).toLowerCase().trim();
    
    const enrolled = fetchedCourse.students.some((s) => {
      try {
        // Handle both populated object and ID string
        let studentId;
        
        if (s.student && typeof s.student === 'object' && s.student._id) {
          // Populated student object
          studentId = String(s.student._id).toLowerCase().trim();
        } else if (s.student) {
          // Direct student ID
          studentId = String(s.student).toLowerCase().trim();
        } else {
          return false;
        }
        
        const match = studentId === userIdStr;
        if (match) {
          console.log('✓ Enrollment match found:', { studentId, userIdStr });
        }
        return match;
      } catch (e) {
        console.error('Error comparing student ID:', e, { student: s.student, userId });
        return false;
      }
    });
    
    return enrolled;
  }, []);

  // ✅ ВЫНОСИМ отсюда наружу
  const fetchCourse = useCallback(async () => {
    if (!id) return;

    setLoading(true);

    try {
      // Always fetch fresh course data to get latest enrollment status
      const response = await coursesService.getById(id);
      // coursesService.getById returns the course object directly
      const fetchedCourse = response;

      setCourse(fetchedCourse);

      // Check enrollment from both localStorage and course data
      const enrolledFromStorage = checkEnrollmentFromStorage(id, user?.id);
      
      // Log enrollment info
      console.log('=== ENROLLMENT DEBUG ===');
      console.log('Course ID:', id);
      console.log('User ID:', user?.id);
      console.log('Enrolled from storage:', enrolledFromStorage);
      console.log('Course students count:', fetchedCourse?.students?.length);
      console.log('Course students:', fetchedCourse?.students);
      
      const enrolledFromCourse = checkEnrollmentFromCourse(fetchedCourse, user?.id);
      console.log('Enrolled from course data:', enrolledFromCourse);
      
      // Priority: Course data (fresh) over localStorage
      const enrolled = enrolledFromCourse || enrolledFromStorage;
      console.log('Final enrollment status:', enrolled);
      console.log('========================');

      setIsEnrolled(enrolled);

      // Update localStorage if enrolled from course data
      if (enrolledFromCourse && user?.id) {
        try {
          const enrolledCourses = JSON.parse(localStorage.getItem('enrolled-courses') || '[]');
          const courseIdStr = String(id);
          if (!enrolledCourses.some(cId => String(cId) === courseIdStr)) {
            enrolledCourses.push(courseIdStr);
            localStorage.setItem('enrolled-courses', JSON.stringify(enrolledCourses));
            console.log('✓ Updated localStorage with enrollment');
          }
        } catch {
          // Silently fail if localStorage is not available
        }
      }

    } catch (err) {
      console.error('Error fetching course:', err);
      setError(err.response?.data?.message || 'Failed to fetch course');
    }

    setLoading(false);
  }, [id, user?.id, setLoading, setCourse, setError, checkEnrollmentFromStorage, checkEnrollmentFromCourse]);

  // Запуск при загрузке
  useEffect(() => {
    fetchCourse();

    return () => setCourse(null);
  }, [fetchCourse, setCourse]);

  return {
    course,
    loading,
    error,
    isEnrolled,
    refetch: fetchCourse, // теперь работает правильно
  };
};

export default useCourse;
