// client/src/components/StatsCard.jsx

import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon, color }) => {
  return (
    <motion.div 
      className="bg-card p-6 rounded-lg shadow-soft flex items-center space-x-4"
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className={`p-3 rounded-full ${color}`}>
        {icon}
      </div>
      <div>
        <h3 className="text-muted-foreground text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </motion.div>
  );
};

export default StatsCard;
