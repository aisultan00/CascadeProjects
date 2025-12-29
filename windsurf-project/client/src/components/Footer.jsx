// client/src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Github, Mail, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * The main footer component for the application.
 * Modern footer with gradient background and social links.
 */
const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-gradient-to-t from-primary/5 to-transparent border-t border-primary/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <h3 className="font-bold text-lg">EduPlatform</h3>
            </div>
            <p className="text-muted-foreground text-sm">{t('footerEmpowering')}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">{t('footerExplore')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/courses" className="text-muted-foreground hover:text-primary transition-colors">{t('courses')}</Link></li>
              <li><Link to="/top-teachers" className="text-muted-foreground hover:text-primary transition-colors">{t('footerTopTeachers')}</Link></li>
              <li><Link to="/top-students" className="text-muted-foreground hover:text-primary transition-colors">{t('footerTopStudents')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">{t('footerCompany')}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">{t('footerAboutUs')}</a></li>
              <li><a href="#privacy" className="text-muted-foreground hover:text-primary transition-colors">{t('footerPrivacyPolicy')}</a></li>
              <li><a href="#terms" className="text-muted-foreground hover:text-primary transition-colors">{t('footerTermsOfService')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">{t('footerConnect')}</h4>
            <div className="flex gap-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg text-primary transition-colors" title="GitHub">
                <Github className="h-5 w-5" />
              </a>
              <a href="mailto:contact@eduplatform.com" className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg text-primary transition-colors" title="Email">
                <Mail className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg text-primary transition-colors" title="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EduPlatform. {t('footerAllRightsReserved')} | {t('footerBuiltWithLove')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
