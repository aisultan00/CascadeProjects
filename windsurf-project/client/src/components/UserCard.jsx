// client/src/components/UserCard.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { User, Star, BookOpen } from 'lucide-react';

const UserCard = ({ user, type }) => {
  return (
    <motion.div 
      className="bg-card p-6 rounded-lg shadow-soft text-center"
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="mb-4">
        <div className="w-24 h-24 rounded-full mx-auto bg-muted flex items-center justify-center">
          <User className="h-12 w-12 text-muted-foreground" />
        </div>
      </div>
      <h3 className="text-xl font-bold">{user.name}</h3>
      {type === 'teacher' && (
        <div className="text-muted-foreground mt-2 flex items-center justify-center space-x-4">
          <div className="flex items-center">
            <BookOpen className="h-4 w-4 mr-1" />
            <span>{user.courseCount || 0} Courses</span>
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-1 text-yellow-500" />
            <span>{user.averageRating?.toFixed(1) || 'N/A'} Rating</span>
          </div>
        </div>
      )}
      {type === 'student' && (
        <p className="text-muted-foreground mt-2">{user.xp || 0} XP</p>
      )}
    </motion.div>
  );
};

export default UserCard;
