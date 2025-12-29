// client/src/pages/TeacherCoursesPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import coursesService from '../services/courses.service';
import SkeletonLoader from '../components/Loader';
import { Plus } from 'lucide-react';

/**
 * Page for teachers to view and manage their created courses.
 */
const TeacherCoursesPage = () => {
  // TODO: This should fetch only the teacher's courses
  const { data: coursesData, loading, error } = useFetch(coursesService.getAll);

  if (error) return <div className="text-center text-red-500">Error: {error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">My Courses</h1>
        <Link to="/dashboard/courses/create" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md flex items-center">
          <Plus className="h-5 w-5 mr-2" />
          Create Course
        </Link>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <SkeletonLoader key={i} className="h-64" />)
          : coursesData?.courses.map(course => (
              <div key={course._id} className="bg-card rounded-lg p-4 shadow-soft">
                <h3 className="font-bold text-lg mb-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{course.students.length} students</p>
                <div className="flex space-x-2">
                    <Link to={`/dashboard/courses/${course._id}/edit`} className="bg-secondary text-secondary-foreground text-sm px-3 py-1 rounded-md hover:bg-muted">
                        Edit
                    </Link>
                    {/* TODO: Add delete functionality */}
                    <button className="bg-red-500 text-white text-sm px-3 py-1 rounded-md hover:bg-red-600">
                        Delete
                    </button>
                </div>
              </div>
            ))
        }
      </div>
    </div>
  );
};

export default TeacherCoursesPage;
