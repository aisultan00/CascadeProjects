// client/src/components/EnrollmentModal.jsx

import React, { useState } from 'react';
import { X } from 'lucide-react';

/**
 * A modal component for handling course enrollment.
 */
const EnrollmentModal = ({ course, onClose, onEnroll }) => {
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleEnroll = async () => {
    setLoading(true);
    if (step === 1) {
      const success = await onEnroll(password);
      if (success) {
        setStep(2);
      }
    } else {
      await onEnroll(password, token);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card p-8 rounded-lg shadow-lg max-w-sm w-full relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <X className="h-6 w-6" />
        </button>
        <h2 className="text-2xl font-bold mb-4">Enroll in {course.title}</h2>
        {course.mode === 'private' && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-muted-foreground mb-1">Course Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full px-3 py-2 bg-background border border-muted rounded-md"
            />
          </div>
        )}
        {step === 1 ? (
          <p className="text-muted-foreground mb-6">Are you sure you want to enroll in this course?</p>
        ) : (
          <div className="mb-4">
            <label className="block text-sm font-medium text-muted-foreground mb-1">Enrollment Code</label>
            <input 
              type="text" 
              value={token} 
              onChange={(e) => setToken(e.target.value)} 
              className="w-full px-3 py-2 bg-background border border-muted rounded-md"
            />
            <p className="text-sm text-muted-foreground mt-1">Check your email for the enrollment code.</p>
          </div>
        )}
        <div className="flex justify-end space-x-4">
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">Cancel</button>
          <button onClick={handleEnroll} disabled={loading} className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50">
            {loading ? 'Enrolling...' : 'Confirm Enrollment'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentModal;
