// client/src/components/Header.jsx

import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useThemeStore from '../store/theme.store';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import { BookOpen, LogOut, Settings, Moon, Sun } from 'lucide-react';

/**
 * The main header component for the application.
 * Displays navigation links and user-specific actions.
 */
const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, toggleTheme } = useThemeStore();
  const { t } = useLanguage();

  return (
    <header className="bg-card shadow-soft sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">EduPlatform</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink to="/courses" className={({isActive}) => `text-muted-foreground hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`}>{t('courses')}</NavLink>
            {/* Add other public links here */}
          </nav>
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-primary"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </button>
            <LanguageSwitcher />

            {isAuthenticated ? (
              <>
                <Link to="/settings" className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors" title="Settings">
                    <Settings className="h-5 w-5" />
                </Link>
                <Link to="/dashboard" className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                    <span>{t('dashboard')}</span>
                </Link>
                <button onClick={logout} className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                  <LogOut className="h-5 w-5" />
                  <span>{t('logout')}</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-muted-foreground hover:text-primary transition-colors">{t('login')}</Link>
                <Link to="/register" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium transition-colors">
                  {t('signup')}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
