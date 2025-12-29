import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

const CourseContentStep = ({ data, onNext, onPrev }) => {
  const [modules, setModules] = useState(data.modules || [{ title: '', lessons: [{ title: '' }] }]);

  const handleModuleChange = (index, event) => {
    const newModules = [...modules];
    newModules[index][event.target.name] = event.target.value;
    setModules(newModules);
  };

  const handleLessonChange = (moduleIndex, lessonIndex, event) => {
    const newModules = [...modules];
    newModules[moduleIndex].lessons[lessonIndex][event.target.name] = event.target.value;
    setModules(newModules);
  };

  const addModule = () => {
    setModules([...modules, { title: '', lessons: [{ title: '' }] }]);
  };

  const addLesson = (moduleIndex) => {
    const newModules = [...modules];
    newModules[moduleIndex].lessons.push({ title: '' });
    setModules(newModules);
  };

  const removeModule = (index) => {
    const newModules = [...modules];
    newModules.splice(index, 1);
    setModules(newModules);
  };

  const removeLesson = (moduleIndex, lessonIndex) => {
    const newModules = [...modules];
    newModules[moduleIndex].lessons.splice(lessonIndex, 1);
    setModules(newModules);
  };

  const handleNext = () => {
    onNext({ modules });
  };

  return (
    <div className="space-y-6">
      {modules.map((module, moduleIndex) => (
        <div key={moduleIndex} className="p-4 border rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <input
              type="text"
              name="title"
              value={module.title}
              onChange={(e) => handleModuleChange(moduleIndex, e)}
              placeholder={`Module ${moduleIndex + 1} Title`}
              className="w-full p-2 border rounded-md"
            />
            <button onClick={() => removeModule(moduleIndex)} className="ml-4 text-red-500">
              <Trash2 />
            </button>
          </div>
          {module.lessons.map((lesson, lessonIndex) => (
            <div key={lessonIndex} className="flex items-center ml-8 mb-2">
              <input
                type="text"
                name="title"
                value={lesson.title}
                onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, e)}
                placeholder={`Lesson ${lessonIndex + 1} Title`}
                className="w-full p-2 border rounded-md"
              />
              <button onClick={() => removeLesson(moduleIndex, lessonIndex)} className="ml-2 text-red-500">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button onClick={() => addLesson(moduleIndex)} className="ml-8 mt-2 flex items-center text-sm text-blue-500">
            <Plus size={16} className="mr-1" /> Add Lesson
          </button>
        </div>
      ))}
      <button onClick={addModule} className="w-full mt-4 flex items-center justify-center p-2 border-2 border-dashed rounded-lg text-blue-500">
        <Plus className="mr-2" /> Add Module
      </button>
      <div className="flex justify-between mt-6">
        <button onClick={onPrev} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300">
          Previous
        </button>
        <button onClick={handleNext} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
          Next
        </button>
      </div>
    </div>
  );
};

export default CourseContentStep;
