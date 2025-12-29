// client/src/components/CourseInfoTab.jsx

import React, { useState } from 'react';

const CourseInfoTab = ({ course, onUpdate }) => {
  const [formData, setFormData] = useState(course);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Title</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-3 py-2 bg-background border border-muted rounded-md" />
      </div>
      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Description</label>
        <textarea name="description" value={formData.description} onChange={handleChange} required rows="4" className="w-full px-3 py-2 bg-background border border-muted rounded-md"></textarea>
      </div>
      <div className="flex justify-end">
        <button type="submit" className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">Save Changes</button>
      </div>
    </form>
  );
};

export default CourseInfoTab;
