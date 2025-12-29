// client/src/pages/EditCoursePage.jsx

import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import useCourse from '../hooks/useCourse';
import { FullPageLoader } from '../components/Loader';
import invitesService from '../services/invites.service';
import coursesService from '../services/courses.service';
import modulesService from '../services/modules.service';
import lessonsService from '../services/lessons.service';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import Tabs from '../components/Tabs';
import CourseInfoTab from '../components/CourseInfoTab';
import ModulesTab from '../components/ModulesTab';
import StudentsTab from '../components/StudentsTab';
import ModuleModal from '../components/ModuleModal';
import LessonModal from '../components/LessonModal';


/**
 * Page for teachers to edit a course, including its modules and lessons.
 */
const EditCoursePage = () => {
  const { course, loading, error, refetch: refetchCourse } = useCourse();
  const [inviteLink, setInviteLink] = useState(null);
  const [moduleModalOpen, setModuleModalOpen] = useState(false);
  const [lessonModalOpen, setLessonModalOpen] = useState(false);
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [editingModule, setEditingModule] = useState(null);
  const [editingLesson, setEditingLesson] = useState(null);
  const [savingModule, setSavingModule] = useState(false);
  const [savingLesson, setSavingLesson] = useState(false);

  const handleGenerateInvite = async () => {
    try {
      const response = await invitesService.generate(course._id);
      setInviteLink(response.data);
      toast.success('Invite link generated!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate invite link.');
    }
  };


  const handleUpdateCourse = async (updatedData) => {
    try {
      await coursesService.update(course._id, updatedData);
      refetchCourse();
      toast.success('Course updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update course.');
    }
  };

  const handleAddModule = () => {
    setEditingModule(null);
    setModuleModalOpen(true);
  };

  const handleEditModule = (module) => {
    setEditingModule(module);
    setModuleModalOpen(true);
  };

  const handleDeleteModule = async (moduleId) => {
    if (!window.confirm('Are you sure you want to delete this module? All lessons will be deleted.')) {
      return;
    }
    try {
      await modulesService.delete(moduleId);
      toast.success('Module deleted successfully!');
      refetchCourse();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete module';
      toast.error(message);
    }
  };

  const handleSaveModule = async (moduleData) => {
    setSavingModule(true);
    try {
      if (editingModule) {
        // Update existing module
        await modulesService.update(editingModule._id, moduleData);
        toast.success('Module updated successfully!');
      } else {
        // Create new module
        await modulesService.create(course._id, moduleData);
        toast.success('Module added successfully!');
      }
      setModuleModalOpen(false);
      setEditingModule(null);
      refetchCourse();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save module';
      toast.error(message);
      throw error;
    } finally {
      setSavingModule(false);
    }
  };

  const handleAddLesson = (moduleId) => {
    setSelectedModuleId(moduleId);
    setEditingLesson(null);
    setLessonModalOpen(true);
  };

  const handleEditLesson = (lesson, moduleId) => {
    setSelectedModuleId(moduleId);
    setEditingLesson(lesson);
    setLessonModalOpen(true);
  };

  const handleDeleteLesson = async (lessonId) => {
    if (!window.confirm('Are you sure you want to delete this lesson?')) {
      return;
    }
    try {
      await lessonsService.delete(lessonId);
      toast.success('Lesson deleted successfully!');
      refetchCourse();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete lesson';
      toast.error(message);
    }
  };

  const handleSaveLesson = async (lessonData) => {
    setSavingLesson(true);
    try {
      if (editingLesson) {
        // Update existing lesson
        await lessonsService.update(editingLesson._id, lessonData);
        toast.success('Lesson updated successfully!');
      } else {
        // Create new lesson
        await lessonsService.create(selectedModuleId, lessonData);
        toast.success('Lesson added successfully!');
      }
      setLessonModalOpen(false);
      setEditingLesson(null);
      setSelectedModuleId(null);
      refetchCourse();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save lesson';
      toast.error(message);
      throw error;
    } finally {
      setSavingLesson(false);
    }
  };

  if (loading) return <FullPageLoader />;
  if (error) return <div className="text-center text-red-500">Error: {error}</div>;
  if (!course) return <div className="text-center">Course not found.</div>;

  const tabs = [
    { label: 'Course Info', content: <CourseInfoTab course={course} onUpdate={handleUpdateCourse} /> },
    { 
      label: 'Modules & Lessons', 
      content: (
        <ModulesTab 
          modules={course.modules} 
          onAddModule={handleAddModule} 
          onAddLesson={handleAddLesson}
          onEditModule={handleEditModule}
          onDeleteModule={handleDeleteModule}
          onEditLesson={handleEditLesson}
          onDeleteLesson={handleDeleteLesson}
        /> 
      ) 
    },
    { label: 'Students', content: <StudentsTab students={course.students} /> },
  ];

  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold">Manage Course</h1>
          <p className="text-muted-foreground mt-2">Editing: {course.title}</p>
        </div>
        {course.mode === 'invite' && (
          <button onClick={handleGenerateInvite} className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">
            Generate Invite Link
          </button>
        )}
      </motion.div>

      {inviteLink && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Invite Link:</strong>
          <span className="block sm:inline ml-2">{`${window.location.origin}/invite/${inviteLink.token}`}</span>
        </div>
      )}

      <div className="bg-card p-6 rounded-lg shadow-soft">
        <Tabs tabs={tabs} />
      </div>

      <ModuleModal
        isOpen={moduleModalOpen}
        module={editingModule}
        courseId={course._id}
        onClose={() => {
          setModuleModalOpen(false);
          setEditingModule(null);
        }}
        onSave={handleSaveModule}
        isLoading={savingModule}
      />

      <LessonModal
        isOpen={lessonModalOpen}
        lesson={editingLesson}
        moduleId={selectedModuleId}
        onClose={() => {
          setLessonModalOpen(false);
          setEditingLesson(null);
          setSelectedModuleId(null);
        }}
        onSave={handleSaveLesson}
        isLoading={savingLesson}
      />

    </div>
  );
};

export default EditCoursePage;