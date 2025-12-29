// client/src/components/CourseInfoStep.jsx

import React, { useState } from 'react';

const CourseInfoStep = ({ data, onNext, categories, isLoading }) => {
  const [formData, setFormData] = useState(data);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleNext = () => {
    if (!formData.category) {
      setError('Please select a category');
      return;
    }
    if (!formData.title) {
      setError('Please enter a title');
      return;
    }
    if (!formData.description) {
      setError('Please enter a description');
      return;
    }
    onNext(formData);
  };

  return (
    <div className="space-y-4">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-md text-sm">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Title</label>
        <input 
          type="text" 
          name="title" 
          value={formData.title || ''} 
          onChange={handleChange} 
          placeholder="Enter course title"
          required 
          className="w-full px-3 py-2 bg-background border border-muted rounded-md focus:outline-none focus:ring-2 focus:ring-primary" 
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Description</label>
        <textarea 
          name="description" 
          value={formData.description || ''} 
          onChange={handleChange} 
          placeholder="Enter course description"
          required 
          rows="4" 
          className="w-full px-3 py-2 bg-background border border-muted rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        ></textarea>
      </div>
      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Category</label>
        <select 
          name="category" 
          value={formData.category || ''} 
          onChange={handleChange} 
          disabled={isLoading || !categories || categories.length === 0}
          className="w-full px-3 py-2 bg-background border border-muted rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <option value="" disabled>
            {isLoading ? 'Loading categories...' : categories && categories.length === 0 ? 'No categories available' : 'Select a category'}
          </option>
          {categories && categories.map(cat => (
            <option key={cat._id} value={cat._id}>{cat.name}</option>
          ))}
        </select>
        {categories && categories.length === 0 && (
          <p className="text-xs text-red-500 mt-1">No categories available. Please contact an administrator.</p>
        )}
      </div>
      <div className="flex justify-end">
        <button 
          onClick={handleNext} 
          disabled={isLoading || !categories || categories.length === 0}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CourseInfoStep;
