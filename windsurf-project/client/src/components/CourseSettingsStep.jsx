// client/src/components/CourseSettingsStep.jsx

import React, { useState } from 'react';

const CourseSettingsStep = ({ data, onNext, onPrev, isLastStep }) => {
  const [formData, setFormData] = useState(data);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    // Convert date strings to ISO 8601 format for API
    const dataToSubmit = { ...formData };
    if (dataToSubmit.registrationStart) {
      dataToSubmit.registrationStart = new Date(dataToSubmit.registrationStart).toISOString();
    }
    if (dataToSubmit.registrationDeadline) {
      dataToSubmit.registrationDeadline = new Date(dataToSubmit.registrationDeadline).toISOString();
    }
    if (dataToSubmit.courseStart) {
      dataToSubmit.courseStart = new Date(dataToSubmit.courseStart).toISOString();
    }
    if (dataToSubmit.courseEnd) {
      dataToSubmit.courseEnd = new Date(dataToSubmit.courseEnd).toISOString();
    }
    onNext(dataToSubmit);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Mode</label>
        <select name="mode" value={formData.mode || 'public'} onChange={handleChange} className="w-full px-3 py-2 bg-background border border-muted rounded-md">
          <option value="public">Public</option>
          <option value="private">Private (Password)</option>
          <option value="invite">Invite Only</option>
        </select>
      </div>
      {formData.mode === 'private' && (
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Course Password</label>
          <input type="password" name="password" value={formData.password || ''} onChange={handleChange} className="w-full px-3 py-2 bg-background border border-muted rounded-md" />
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Registration Starts</label>
          <input type="date" name="registrationStart" value={formData.registrationStart || ''} onChange={handleChange} required className="w-full px-3 py-2 bg-background border border-muted rounded-md" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Registration Ends</label>
          <input type="date" name="registrationDeadline" value={formData.registrationDeadline || ''} onChange={handleChange} required className="w-full px-3 py-2 bg-background border border-muted rounded-md" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Course Starts</label>
          <input type="date" name="courseStart" value={formData.courseStart || ''} onChange={handleChange} required className="w-full px-3 py-2 bg-background border border-muted rounded-md" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Course Ends</label>
          <input type="date" name="courseEnd" value={formData.courseEnd || ''} onChange={handleChange} required className="w-full px-3 py-2 bg-background border border-muted rounded-md" />
        </div>
      </div>
      <div className="flex justify-between">
        <button onClick={onPrev} className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md hover:bg-muted">Previous</button>
        <button onClick={handleNext} className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">{isLastStep ? 'Create Course' : 'Next'}</button>
      </div>
    </div>
  );
};

export default CourseSettingsStep;
