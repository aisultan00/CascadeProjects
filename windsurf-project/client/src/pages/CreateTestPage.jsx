// client/src/pages/CreateTestPage.jsx

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import testsService from '../services/tests.service';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';

/**
 * Page for teachers to create a new test for a lesson.
 */
const CreateTestPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([{
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
  }]);
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState(60);

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...questions];
    newQuestions[index][field] = value;
    setQuestions(newQuestions);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[oIndex] = value;
    setQuestions(newQuestions);
  };

  const addQuestion = () => {
    setQuestions([...questions, { question: '', options: ['', '', '', ''], correctAnswer: 0 }]);
  };

  const removeQuestion = (index) => {
    const newQuestions = questions.filter((_, i) => i !== index);
    setQuestions(newQuestions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await testsService.create({ lesson: lessonId, questions, duration });
      toast.success('Test created successfully!');
      navigate(-1); // Go back to the previous page
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create test');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Create Test</h1>
        <div>
          <label className="text-sm font-medium text-muted-foreground mr-2">Duration (minutes)</label>
          <input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} required className="w-24 px-3 py-2 bg-background border border-muted rounded-md" />
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-8">
        {questions.map((q, qIndex) => (
          <div key={qIndex} className="bg-card p-6 rounded-lg shadow-soft space-y-4 relative">
            <button type="button" onClick={() => removeQuestion(qIndex)} className="absolute top-4 right-4 text-muted-foreground hover:text-red-500">
              <Trash2 className="h-5 w-5" />
            </button>
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">Question {qIndex + 1}</label>
              <input type="text" value={q.question} onChange={(e) => handleQuestionChange(qIndex, 'question', e.target.value)} required className="w-full px-3 py-2 bg-background border border-muted rounded-md" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {q.options.map((opt, oIndex) => (
                <div key={oIndex} className="flex items-center">
                  <input type="radio" name={`correctAnswer-${qIndex}`} checked={q.correctAnswer === oIndex} onChange={() => handleQuestionChange(qIndex, 'correctAnswer', oIndex)} className="mr-2" />
                  <input type="text" value={opt} onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)} required className="w-full px-3 py-2 bg-background border border-muted rounded-md" />
                </div>
              ))}
            </div>
          </div>
        ))}
        <button type="button" onClick={addQuestion} className="w-full flex items-center justify-center p-3 bg-card hover:bg-muted rounded-lg shadow-soft font-bold">
          <Plus className="h-5 w-5 mr-2" />
          Add Question
        </button>
        <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground py-3 rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50">
          {loading ? 'Creating Test...' : 'Save Test'}
        </button>
      </form>
    </div>
  );
};

export default CreateTestPage;
