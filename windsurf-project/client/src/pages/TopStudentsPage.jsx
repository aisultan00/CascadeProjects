// client/src/pages/TopStudentsPage.jsx

import React, { useState, useMemo } from 'react';
import useFetch from '../hooks/useFetch';
import usersService from '../services/users.service';
import SkeletonLoader from '../components/Loader';
import UserCard from '../components/UserCard';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Page to display the top students based on completed courses.
 */
const TopStudentsPage = () => {
  const { data: students, loading, error } = useFetch(usersService.getTopStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('xp_desc');
  const { t } = useLanguage();

  const filteredAndSortedStudents = useMemo(() => {
    if (!students) return [];

    let filtered = students.filter(student => 
      student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'xp_desc':
          return (b.xp || 0) - (a.xp || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [students, searchTerm, sortBy]);

  if (error) return <div className="text-center text-red-500">Error: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">{t('topStudentsTitle')}</h1>

      <div className="bg-card p-6 rounded-lg shadow-soft mb-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type="text" 
              placeholder={t('searchForStudents')} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full pl-10 pr-4 py-2 bg-background border border-muted rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>
          <div>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)} 
              className="w-full px-4 py-2 bg-background border border-muted rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
            >
              <option value="xp_desc">{t('sortByXP')}</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonLoader key={i} className="h-48" />)}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedStudents.map(student => (
            <UserCard key={student._id} user={student} type="student" />
          ))}
        </div>
      )}
    </div>
  );
};

export default TopStudentsPage;
