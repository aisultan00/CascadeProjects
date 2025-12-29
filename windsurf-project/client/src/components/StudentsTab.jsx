// client/src/components/StudentsTab.jsx

import React from 'react';
import ProgressBar from './ProgressBar';

const StudentsTab = ({ students }) => {
  if (!students || students.length === 0) {
    return <p className="text-muted-foreground">No students enrolled yet.</p>;
  }

  return (
    <div className="space-y-4">
      {students.map(student => (
        <div key={student._id} className="bg-card p-4 rounded-lg shadow-soft flex items-center justify-between">
          <div>
            <p className="font-bold">{student.name}</p>
            <p className="text-sm text-muted-foreground">{student.email}</p>
          </div>
          <div className="w-1/3">
            <ProgressBar progress={student.progress || 0} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentsTab;
