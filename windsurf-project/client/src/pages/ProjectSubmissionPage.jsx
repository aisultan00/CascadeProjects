// client/src/pages/ProjectSubmissionPage.jsx

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import tasksService from '../services/tasks.service';
import toast from 'react-hot-toast';

/**
 * Page for students to submit their project or assignment.
 */
const ProjectSubmissionPage = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('assignment', taskId);
    if (content) formData.append('content', content);
    if (file) formData.append('file', file);

    try {
      await tasksService.createSubmission(formData);
      toast.success('Submission successful!');
      navigate(`/dashboard`); // Redirect to dashboard after submission
    } catch (error) {
      toast.error(error.response?.data?.message || 'Submission failed.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Submit Your Work</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-card p-6 rounded-lg shadow-soft">
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Your submission (text)</label>
          <textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            rows="5" 
            className="w-full px-3 py-2 bg-background border border-muted rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Or upload a file</label>
          <input 
            type="file" 
            onChange={handleFileChange} 
            className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90" 
          />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50">
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default ProjectSubmissionPage;
