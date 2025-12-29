// client/src/layouts/DashboardLayout.jsx

import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

/**
 * Layout for the user dashboard pages.
 * Includes a sidebar for navigation.
 */
const DashboardLayout = () => {
  const { user } = useAuth();

  const studentLinks = [
    { to: '/dashboard/progress', label: 'My Progress' },
    { to: '/dashboard/grades', label: 'My Grades' },
    { to: '/dashboard/deadlines', label: 'Deadlines' },
  ];

  const teacherLinks = [
    { to: '/dashboard/courses', label: 'My Courses' },
    { to: '/dashboard/stats', label: 'Statistics' },
    { to: '/dashboard/submissions', label: 'Submissions' },
  ];

  const links = user?.role === 'student' ? studentLinks : teacherLinks;

  return (
    <div className="flex">
      <aside className="w-64 bg-card p-6">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>
        <nav className="flex flex-col space-y-2">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-md text-sm font-medium transition-colors ` +
                (isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-muted')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-grow p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
