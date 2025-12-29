// client/src/components/Schedule.jsx

import React from 'react';
import { Calendar } from 'lucide-react';

const Schedule = ({ deadlines }) => {
  if (!deadlines || deadlines.length === 0) {
    return (
      <div className="bg-card p-6 rounded-lg shadow-soft text-center">
        <h3 className="text-xl font-bold mb-4">Upcoming Deadlines</h3>
        <p className="text-muted-foreground">No upcoming deadlines.</p>
      </div>
    );
  }

  return (
    <div className="bg-card p-6 rounded-lg shadow-soft">
      <h3 className="text-xl font-bold mb-4 flex items-center"><Calendar className="h-6 w-6 mr-2"/> Upcoming Deadlines</h3>
      <ul className="space-y-4">
        {deadlines.map((deadline, index) => (
          <li key={index} className="flex justify-between items-center">
            <div>
              <p className="font-semibold">{deadline.title}</p>
              <p className="text-sm text-muted-foreground">{deadline.course}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-primary">{new Date(deadline.date).toLocaleDateString()}</p>
              <p className="text-sm text-muted-foreground">{new Date(deadline.date).toLocaleTimeString()}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Schedule;
