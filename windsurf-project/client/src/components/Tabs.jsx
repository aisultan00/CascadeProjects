// client/src/components/Tabs.jsx

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Tabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div className="flex border-b border-muted">
        {tabs.map((tab, index) => (
          <button 
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-6 py-3 text-lg font-medium relative ${
              activeTab === index ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
            {activeTab === index && (
              <motion.div 
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                layoutId="underline"
              />
            )}
          </button>
        ))}
      </div>
      <div className="py-6">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;
