// client/src/App.jsx

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardStudentPage from './pages/DashboardStudentPage';
import DashboardTeacherPage from './pages/DashboardTeacherPage';
import useAuth from './hooks/useAuth';
import useThemeStore from './store/theme.store';
import TopTeachersPage from './pages/TopTeachersPage';
import TopStudentsPage from './pages/TopStudentsPage';
import TeacherCoursesPage from './pages/TeacherCoursesPage';
import CreateCoursePage from './pages/CreateCoursePage';
import EditCoursePage from './pages/EditCoursePage';
import CreateTestPage from './pages/CreateTestPage';
import TestPage from './pages/TestPage';
import InvitePage from './pages/InvitePage';
import CourseLearningPage from './pages/CourseLearningPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const { user } = useAuth();
  const initializeTheme = useThemeStore((state) => state.initializeTheme);

  useEffect(() => {
    // Initialize theme on app load
    initializeTheme();
  }, [initializeTheme]);

  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/top-teachers" element={<TopTeachersPage />} />
          <Route path="/top-students" element={<TopStudentsPage />} />
          {/* Protected Routes privacy */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                {user?.role === 'student' ? <DashboardStudentPage /> : <DashboardTeacherPage />}
              </ProtectedRoute>
            }
          />

          <Route path="/dashboard/courses" element={<ProtectedRoute><TeacherCoursesPage /></ProtectedRoute>} />
          <Route path="/dashboard/courses/create" element={<ProtectedRoute><CreateCoursePage /></ProtectedRoute>} />
          <Route path="/dashboard/courses/:id/edit" element={<ProtectedRoute><EditCoursePage /></ProtectedRoute>} />
          <Route path="/dashboard/lessons/:lessonId/create-test" element={<ProtectedRoute><CreateTestPage /></ProtectedRoute>} />
          <Route path="/courses/:id/learn" element={<ProtectedRoute><CourseLearningPage /></ProtectedRoute>} />
          <Route path="/tests/:testId" element={<ProtectedRoute><TestPage /></ProtectedRoute>} />
          <Route path="/invite/:token" element={<ProtectedRoute><InvitePage /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
