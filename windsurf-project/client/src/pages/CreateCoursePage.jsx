// client/src/pages/CreateCoursePage.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import coursesService from '../services/courses.service';
import useFetch from '../hooks/useFetch';
import categoriesService from '../services/categories.service';
import toast from 'react-hot-toast';
import MultiStepForm from '../components/MultiStepForm';
import CourseContentStep from '../components/CourseContentStep';
import CourseInfoStep from '../components/CourseInfoStep';
import CourseSettingsStep from '../components/CourseSettingsStep';

/**
 * Page for teachers to create a new course.
 */
const CreateCoursePage = () => {
  const navigate = useNavigate();
  const { data: categoriesData, loading: categoriesLoading, error: categoriesError } = useFetch(categoriesService.getAll);

  const handleSubmit = async (formData) => {
    try {
      await coursesService.create(formData);
      toast.success('Course created successfully!');
      navigate('/dashboard');
    } catch (error) {
      // Check if there are validation errors
      const validationErrors = error.response?.data?.data;
      if (Array.isArray(validationErrors) && validationErrors.length > 0) {
        // Show first validation error
        const firstError = validationErrors[0];
        toast.error(firstError.msg || firstError.message || 'Validation failed');
      } else {
        toast.error(error.response?.data?.message || 'Failed to create course');
      }
    }
  };

  if (categoriesError) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-card p-8 rounded-lg shadow-soft text-center">
          <p className="text-red-500">Failed to load categories: {categoriesError}</p>
        </div>
      </div>
    );
  }

  const steps = [
    {
      name: 'Course Info',
      component: (props) => <CourseInfoStep {...props} categories={categoriesData?.categories} isLoading={categoriesLoading} />,
    },
    {
      name: 'Course Content',
      component: CourseContentStep,
    },
    {
      name: 'Course Settings',
      component: CourseSettingsStep,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white">Create Your Course</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Shape the future of learning by sharing your expertise with the world.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl-soft">
          <MultiStepForm steps={steps} onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
};

export default CreateCoursePage;
