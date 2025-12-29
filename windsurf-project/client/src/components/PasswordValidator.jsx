// client/src/components/PasswordValidator.jsx

import React, { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';

/**
 * Component that displays password validation rules in real-time
 */
const PasswordValidator = ({ password = '' }) => {
  const [validations, setValidations] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
  });

  useEffect(() => {
    setValidations({
      minLength: password.length >= 6,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
    });
  }, [password]);

  const allValid = Object.values(validations).every(v => v === true);

  const ValidationRule = ({ label, isValid }) => (
    <div className="flex items-center gap-2 text-sm py-1">
      {isValid ? (
        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
      ) : (
        <X className="w-4 h-4 text-gray-300 flex-shrink-0" />
      )}
      <span className={isValid ? 'text-green-600 font-medium' : 'text-gray-600'}>
        {label}
      </span>
    </div>
  );

  return (
    <div className="bg-background border border-blue-200 rounded-lg p-3 mb-4">
      <p className="text-sm font-semibold text-blue-900 mb-2">Password Requirements:</p>
      <div className="space-y-1">
        <ValidationRule label="At least 6 characters" isValid={validations.minLength} />
        <ValidationRule label="One uppercase letter (A-Z)" isValid={validations.hasUppercase} />
        <ValidationRule label="One lowercase letter (a-z)" isValid={validations.hasLowercase} />
        <ValidationRule label="One number (0-9)" isValid={validations.hasNumber} />
      </div>
      {allValid && password.length > 0 && (
        <p className="text-xs text-green-600 font-medium mt-2">✓ Password is strong</p>
      )}
    </div>
  );
};

export default PasswordValidator;
