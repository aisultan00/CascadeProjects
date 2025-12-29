// client/src/components/RecentSubmissions.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

const RecentSubmissions = ({ submissions }) => {
  if (!submissions || submissions.length === 0) {
    return (
      <div className="bg-card p-6 rounded-lg shadow-soft text-center">
        <h3 className="text-xl font-bold mb-4">Recent Submissions</h3>
        <p className="text-muted-foreground">No recent submissions.</p>
      </div>
    );
  }

  return (
    <div className="bg-card p-6 rounded-lg shadow-soft">
      <h3 className="text-xl font-bold mb-4">Recent Submissions</h3>
      <ul className="space-y-4">
        {submissions.map(submission => {
          const lessonTitle = submission.test?.lesson?.title || 'Untitled';
          const courseTitle = submission.test?.lesson?.course?.title || 'Course';
          const studentName = submission.student?.name || 'Unknown';
          const score = submission.score ? Math.round(submission.score) : 0;
          
          return (
            <li key={submission._id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">{studentName}</p>
                  <p className="text-sm text-muted-foreground">{lessonTitle} in {courseTitle}</p>
                  <p className="text-xs text-muted-foreground">Score: {score}%</p>
                </div>
              </div>
              <Link to={`/submissions/${submission._id}`} className="text-sm text-primary hover:underline">View</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default RecentSubmissions;
