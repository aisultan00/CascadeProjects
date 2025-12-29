// client/src/pages/RegisterPage.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Briefcase, Eye, EyeOff, BookOpen, Zap, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import useAuth from '../hooks/useAuth';
import PasswordValidator from '../components/PasswordValidator';
import { useLanguage } from '../context/LanguageContext';

/**
 * The registration page.
 * Contains a form for new users to sign up.
 */
const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: t('passwordsDoNotMatch') });
      return;
    }
    setErrors({});
    setLoading(true);

    try {
      await register(formData);
      navigate('/dashboard');
    } catch (error) {
      const apiErrors = error.response?.data?.data;
      if (apiErrors && Array.isArray(apiErrors)) {
        const newErrors = {};
        apiErrors.forEach(err => {
          newErrors[err.field] = err.message;
        });
        setErrors(newErrors);
      } else {
        setErrors({ form: error.response?.data?.message || t('errorUnexpected') });
      }
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="grid md:grid-cols-2 items-center max-w-5xl w-full bg-card shadow-2xl rounded-2xl overflow-hidden border border-primary/10">
        {/* Left Side - Form */}
        <div className="p-8 md:p-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 mb-8">
              <BookOpen className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">EduPlatform</h1>
            </div>
            <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{t('registerCreateAccount')}</h2>
            <p className="text-muted-foreground mb-8">{t('registerJoinLearners')}</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {errors.form && (
                <motion.div 
                  className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-red-600 dark:text-red-400 text-sm font-medium">{errors.form}</p>
                </motion.div>
              )}

              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">{t('fullName')}</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type="text"
                    name="name"
                    placeholder={t('fullNamePlaceholder')}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-2">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">{t('emailAddress')}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type="email"
                    name="email"
                    placeholder={t('emailPlaceholder')}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-2">{errors.email}</p>}
              </div>

              {/* Password Strength Component */}
              <PasswordValidator password={formData.password} />

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">{t('password')}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-12 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-2">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">{t('confirmPassword')}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-12 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-2">{errors.confirmPassword}</p>}
              </div>

              {/* Role Selection */}
              <div>
                <label className="block text-sm font-medium mb-3 text-foreground">{t('iamA')}</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="relative flex items-center p-3 border-2 border-primary/20 rounded-lg cursor-pointer hover:border-primary/50 transition-all" style={{borderColor: formData.role === 'student' ? 'var(--primary)' : undefined}}>
                    <input
                      type="radio"
                      name="role"
                      value="student"
                      checked={formData.role === 'student'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <User className="h-5 w-5 mr-2 text-primary" />
                    <span className="font-medium">{t('student')}</span>
                  </label>

                  <label className="relative flex items-center p-3 border-2 border-primary/20 rounded-lg cursor-pointer hover:border-primary/50 transition-all" style={{borderColor: formData.role === 'teacher' ? 'var(--primary)' : undefined}}>
                    <input
                      type="radio"
                      name="role"
                      value="teacher"
                      checked={formData.role === 'teacher'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <Briefcase className="h-5 w-5 mr-2 text-primary" />
                    <span className="font-medium">{t('teacher')}</span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
              >
                {loading ? t('creatingAccount') : t('signup')}
              </motion.button>
            </form>
            
            <p className="text-center text-sm text-muted-foreground mt-6">
              {t('alreadyHaveAccount')} <Link to="/login" className="text-primary font-semibold hover:underline">{t('signIn')}</Link>
            </p>
          </motion.div>
        </div>

        {/* Right Side - Hero */}
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-primary/10 to-secondary/10 p-12 text-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
          </div>
          <motion.div 
            className="relative z-10"
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Zap className="h-8 w-8 text-primary" />
              <span className="text-sm font-semibold text-primary">{t('joinEduPlatform')}</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">{t('startLearningToday')}</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t('registerHeroText')}</p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">{t('expertCourses')}</p>
                  <p className="text-sm text-muted-foreground">{t('learnFromProfessionals')}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">{t('flexibleSchedule')}</p>
                  <p className="text-sm text-muted-foreground">{t('learnAtYourOwnPaceShort')}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">{t('certifications')}</p>
                  <p className="text-sm text-muted-foreground">{t('earnRecognizedCredentials')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
