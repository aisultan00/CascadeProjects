// client/src/components/RecentActivity.jsx

import React from 'react';
import { Award, CheckCircle } from 'lucide-react';

const RecentActivity = ({ activities }) => {
  if (!activities || activities.length === 0) {
    return (
      <div className="bg-card p-6 rounded-lg shadow-soft text-center">
        <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
        <p className="text-muted-foreground">No recent activity to display.</p>
      </div>
    );
  }

  return (
    <div className="bg-card p-6 rounded-lg shadow-soft">
      <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
      <ul className="space-y-4">
        {activities.map((activity, index) => (
          <li key={index} className="flex items-center space-x-3">
            {activity.type === 'badge' ? (
              <Award className="h-6 w-6 text-yellow-500" />
            ) : (
              <CheckCircle className="h-6 w-6 text-green-500" />
            )}
            <div>
              <p className="font-semibold">{activity.title}</p>
              <p className="text-sm text-muted-foreground">{activity.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
