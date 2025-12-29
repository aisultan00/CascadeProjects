// client/src/components/TaskItem.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

/**
 * A component to display a task (assignment or project) in a list.
 * Shows the deadline and a link to the submission page.
 */
const TaskItem = ({ task, courseId }) => {
  const deadline = new Date(task.deadline);
  const isOverdue = deadline < new Date();

  return (
    <div className="p-4 bg-card rounded-lg shadow-soft">
      <h4 className="font-bold text-foreground">{task.title}</h4>
      <p className={`text-sm ${isOverdue ? 'text-red-500' : 'text-muted-foreground'}`}>
        Due {formatDistanceToNow(deadline, { addSuffix: true })}
      </p>
      <Link 
        to={`/courses/${courseId}/tasks/${task._id}/submit`}
        className="mt-4 inline-block bg-primary text-primary-foreground text-sm px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
      >
        View Task
      </Link>
    </div>
  );
};

export default TaskItem;
