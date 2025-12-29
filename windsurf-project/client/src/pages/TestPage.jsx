// client/src/pages/TestPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import useAuth from '../hooks/useAuth';
import api from '../services/api';
import { FullPageLoader } from '../components/Loader';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

/**
 * Test Taking Page
 * Students take tests and receive scores
 * Requires enrollment verification
 */
const TestPage = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const { data: test, loading, error } = useFetch(
    testId ? `/tests/${testId}` : null,
    'GET'
  );

  const questions = test?.questions || [];
  const currentQuestion = questions[currentQuestionIndex];

  const handleSelectOption = (optionIndex) => {
    if (submitted) return; // Prevent changes after submission
    setAnswers({
      ...answers,
      [currentQuestionIndex]: optionIndex,
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitTest = async () => {
    // Validate all questions answered
    const unansweredCount = questions.filter((_, idx) => answers[idx] === undefined).length;
    if (unansweredCount > 0) {
      toast.error(`Please answer all ${unansweredCount} unanswered questions`);
      return;
    }

    try {
      // Calculate score
      let correctCount = 0;
      const detailedFeedback = questions.map((question, idx) => {
        const selectedOptionIndex = answers[idx];
        const isCorrect = question.correctAnswer === selectedOptionIndex;
        if (isCorrect) correctCount++;
        return {
          questionId: question._id,
          question: question.question,
          selectedAnswer: question.options[selectedOptionIndex],
          correctAnswer: question.options[question.correctAnswer],
          isCorrect,
        };
      });

      const scorePercentage = Math.round((correctCount / questions.length) * 100);
      setScore(scorePercentage);
      setFeedback(detailedFeedback);
      setSubmitted(true);

      // Submit to backend
      const answersArray = questions.map((_, idx) => answers[idx]);
      await api.post(`/tests/${testId}/submit`, {
        answers: answersArray,
      });

      toast.success(`Test submitted! Score: ${scorePercentage}%`);
    } catch (err) {
      console.error('Error submitting test:', err);
      toast.error('Failed to submit test');
    }
  };

  const handleReturnToCourse = () => {
    navigate('/courses');
  };

  if (loading) return <FullPageLoader />;
  if (error) return <div className="text-center text-red-500 py-20">Error: {error}</div>;
  if (!test) return <div className="text-center py-20">Test not found</div>;

  if (submitted && score !== null) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4"
      >
        <div className="bg-card rounded-lg shadow-2xl p-12 max-w-2xl w-full text-center space-y-6">
          {/* Score Circle */}
          <div className="flex justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-32 h-32 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center"
            >
              <span className="text-5xl font-bold text-white">{score}%</span>
            </motion.div>
          </div>

          {/* Message */}
          <div>
            <h2 className="text-3xl font-bold mb-2">
              {score >= 80 ? '🎉 Excellent!' : score >= 60 ? '✅ Good Job!' : '📚 Keep Practicing'}
            </h2>
            <p className="text-muted-foreground text-lg">
              {score >= 80
                ? 'Outstanding performance! You have mastered this material.'
                : score >= 60
                ? 'You passed! Review the material to improve further.'
                : 'Review the content and try again to improve your score.'}
            </p>
          </div>

          {/* Results Summary */}
          <div className="bg-muted/50 rounded-lg p-6 space-y-3">
            <div className="flex justify-between">
              <span>Correct Answers:</span>
              <span className="font-semibold">
                {feedback.filter((f) => f.isCorrect).length} / {questions.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Time Spent:</span>
              <span className="font-semibold">~5 minutes</span>
            </div>
          </div>

          {/* Review Section */}
          {feedback.length > 0 && (
            <div className="text-left space-y-4 max-h-80 overflow-y-auto bg-muted/30 rounded-lg p-4">
              <h3 className="font-semibold text-lg">Answer Review:</h3>
              {feedback.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`p-4 rounded-lg border-2 ${
                    item.isCorrect
                      ? 'border-green-500 bg-green-500/10'
                      : 'border-red-500 bg-red-500/10'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      {item.isCorrect ? (
                        <Check className="h-5 w-5 text-green-500" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium mb-2">{item.question}</p>
                      {!item.isCorrect && (
                        <div className="space-y-1 text-sm">
                          <p className="text-red-400">Your answer: {item.selectedAnswer}</p>
                          <p className="text-green-400">Correct answer: {item.correctAnswer}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={handleReturnToCourse}
              className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium"
            >
              Return to Course
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="bg-card rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold mb-2">{test.title}</h1>
          <p className="text-muted-foreground">{test.description}</p>
        </div>

        {/* Progress Bar */}
        <div className="bg-card rounded-lg shadow-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {Object.keys(answers).length} answered
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <motion.div
              animate={{
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
            />
          </div>
        </div>

        {/* Question */}
        {currentQuestion && (
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-card rounded-lg shadow-lg p-8 mb-6 space-y-6"
          >
            <h2 className="text-2xl font-bold">{currentQuestion.question}</h2>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = answers[currentQuestionIndex] === idx;
                const isCorrect = idx === currentQuestion.correctAnswer;

                return (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-muted bg-muted/30 hover:border-muted-foreground/50'
                    } ${submitted && isCorrect && 'border-green-500 bg-green-500/10'} ${
                      submitted && isSelected && !isCorrect && 'border-red-500 bg-red-500/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          isSelected
                            ? 'border-primary bg-primary'
                            : 'border-muted-foreground/50'
                        } ${
                          submitted && isCorrect && 'border-green-500 bg-green-500'
                        } ${submitted && isSelected && !isCorrect && 'border-red-500 bg-red-500'}`}
                      >
                        {isSelected && <Check className="h-4 w-4 text-white" />}
                      </div>
                      <span className="text-lg">{option}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Navigation and Submit */}
        <div className="flex gap-4">
          <button
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0 || submitted}
            className="flex items-center justify-center gap-2 bg-muted text-foreground px-6 py-3 rounded-md hover:bg-muted/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" />
            Previous
          </button>

          {currentQuestionIndex < questions.length - 1 ? (
            <button
              onClick={handleNextQuestion}
              disabled={submitted}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmitTest}
              disabled={submitted}
              className="flex-1 bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              Submit Test
            </button>
          )}
        </div>

        {/* Question Indicator */}
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {questions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentQuestionIndex(idx)}
              disabled={submitted}
              className={`w-10 h-10 rounded-full font-semibold transition-all ${
                idx === currentQuestionIndex
                  ? 'bg-primary text-primary-foreground scale-110'
                  : answers[idx] !== undefined
                  ? 'bg-green-500 text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default TestPage;
