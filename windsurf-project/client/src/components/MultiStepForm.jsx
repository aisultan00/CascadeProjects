import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MultiStepForm = ({ steps, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});

  const handleNext = (data) => {
    setFormData(prev => ({ ...prev, ...data }));
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = (data) => {
    const finalData = { ...formData, ...data };
    onSubmit(finalData);
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="relative">
      <div className="mb-8">
        <div className="flex items-center">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentStep > index ? 'bg-green-500 text-white' : currentStep === index ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                  }`}>
                  {currentStep > index ? '✓' : index + 1}
                </div>
                <div className={`ml-4 font-medium ${currentStep >= index ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                  {step.name}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-auto border-t-2 transition-all duration-300 mx-4 ${
                  currentStep > index ? 'border-green-500' : 'border-gray-200 dark:border-gray-700'
                }`}></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="relative overflow-hidden pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <CurrentStepComponent
              data={formData}
              onNext={currentStep === steps.length - 1 ? handleSubmit : handleNext}
              onPrev={handlePrev}
              isFirstStep={currentStep === 0}
              isLastStep={currentStep === steps.length - 1}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MultiStepForm;
