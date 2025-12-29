// client/src/pages/LoginPage.jsx

import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, BookOpen, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import useAuth from '../hooks/useAuth';
import { useLanguage } from '../context/LanguageContext';

/**
 * The login page.
 * Contains a form for users to sign in.
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      await login(formData);
      navigate(from, { replace: true });
    } catch (error) {
      const apiErrors = error.response?.data?.errors;
      if (apiErrors) {
        const newErrors = {};
        apiErrors.forEach(err => {
          newErrors[err.param] = err.msg;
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
            <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{t('loginWelcome')}</h2>
            <p className="text-muted-foreground mb-8">{t('loginSignInToContinue')}</p>
            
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
              
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">{t('password')}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input 
                    type={showPassword ? "text" : "password"} 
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
              
              <motion.button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
              >
                {loading ? t('signingIn') : t('signIn')}
              </motion.button>
            </form>
            
            <p className="text-center text-sm text-muted-foreground mt-6">
              {t('loginNoAccount')} <Link to="/register" className="text-primary font-semibold hover:underline">{t('createOne')}</Link>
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
              <span className="text-sm font-semibold text-primary">{t('welcomeToEduPlatform')}</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">{t('loginStartJourney')}</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t('loginHeroText')}</p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs font-bold text-primary">✓</span>
                </div>
                <div>
                  <p className="font-semibold">{t('expertInstructors')}</p>
                  <p className="text-sm text-muted-foreground">{t('learnFromProfessionals')}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs font-bold text-primary">✓</span>
                </div>
                <div>
                  <p className="font-semibold">{t('flexibleLearning')}</p>
                  <p className="text-sm text-muted-foreground">{t('learnAtYourPace')}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs font-bold text-primary">✓</span>
                </div>
                <div>
                  <p className="font-semibold">{t('careerGrowth')}</p>
                  <p className="text-sm text-muted-foreground">{t('buildSkillsThatMatter')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;