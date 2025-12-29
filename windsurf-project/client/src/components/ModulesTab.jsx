// client/src/components/ModulesTab.jsx

import React from 'react';
import { Plus, GripVertical, Edit2, Trash2, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ModulesTab = ({ 
  modules, 
  onAddModule, 
  onAddLesson, 
  onEditModule, 
  onDeleteModule,
  onEditLesson,
  onDeleteLesson,
  courseId
}) => {
  const navigate = useNavigate();
  return (
    <div className="space-y-8">
      {modules.map(module => (
        <div key={module._id} className="bg-card p-6 rounded-lg shadow-soft">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center">
              <GripVertical className="h-6 w-6 text-muted-foreground mr-2 cursor-move" />
              <h2 className="text-2xl font-bold">{module.title}</h2>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => onEditModule?.(module)}
                className="flex items-center gap-1 text-sm px-3 py-2 bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 rounded-md transition-colors"
              >
                <Edit2 className="h-4 w-4" />
                Edit
              </button>
              <button 
                onClick={() => onDeleteModule?.(module._id)}
                className="flex items-center gap-1 text-sm px-3 py-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-md transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </div>
          </div>
          <div className="space-y-2 pl-8">
            {module.lessons && module.lessons.map(lesson => (
              <div key={lesson._id} className="flex justify-between items-center p-3 bg-background rounded-md">
                <div className="flex items-center flex-1">
                  <GripVertical className="h-5 w-5 text-muted-foreground mr-2 cursor-move" />
                  <span>{lesson.title}</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate(`/dashboard/lessons/${lesson._id}/create-test`)}
                    className="flex items-center gap-1 text-sm px-2 py-1 bg-purple-500/10 text-purple-500 hover:bg-purple-500/20 rounded transition-colors"
                    title="Create Test for this lesson"
                  >
                    <FileText className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => onEditLesson?.(lesson, module._id)}
                    className="flex items-center gap-1 text-sm px-2 py-1 bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 rounded transition-colors"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => onDeleteLesson?.(lesson._id)}
                    className="flex items-center gap-1 text-sm px-2 py-1 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            <button onClick={() => onAddLesson(module._id)} className="w-full text-left p-3 bg-background hover:bg-muted rounded-md flex items-center text-muted-foreground">
              <Plus className="h-5 w-5 mr-2" />
              Add Lesson
            </button>
          </div>
        </div>
      ))}
      <button onClick={onAddModule} className="w-full text-left p-4 bg-card hover:bg-muted rounded-lg shadow-soft flex items-center font-bold">
          <Plus className="h-5 w-5 mr-2" />
          Add Module
      </button>
    </div>
  );
};

export default ModulesTab;
