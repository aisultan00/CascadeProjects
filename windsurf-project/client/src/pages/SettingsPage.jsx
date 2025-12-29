// client/src/pages/SettingsPage.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Save } from 'lucide-react';
import useThemeStore from '../store/theme.store';
import useAuth from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

/**
 * Settings page for user preferences
 * Includes theme selection and other user preferences
 */
const SettingsPage = () => {
  const { user } = useAuth();
  const { theme, setTheme } = useThemeStore();
  const { t } = useLanguage();
  const [formData, setFormData] = React.useState({
    emailNotifications: true,
    courseUpdates: true,
    theme: theme,
  });

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    setFormData({ ...formData, theme: newTheme });
    toast.success(t('themeChangedSuccess', { theme: newTheme }));
  };

  const handleSavePreferences = () => {
    // Save preferences to backend (future implementation)
    toast.success(t('preferencesSavedSuccess'));
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">{t('settings')}</h1>
          <p className="text-muted-foreground">{t('managePreferences')}</p>
        </div>

        {/* Theme Settings */}
        <div className="bg-card p-6 rounded-lg shadow-soft">
          <h2 className="text-2xl font-bold mb-6">{t('appearance')}</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-3">{t('theme')}</label>
              <div className="grid grid-cols-2 gap-4">
                {/* Light Theme Option */}
                <button
                  onClick={() => handleThemeChange('light')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.theme === 'light'
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center justify-center mb-3">
                    <Sun className="h-8 w-8 text-yellow-500" />
                  </div>
                  <p className="font-medium">{t('light')}</p>
                  <p className="text-sm text-muted-foreground">{t('lightThemeDescription')}</p>
                </button>

                {/* Dark Theme Option */}
                <button
                  onClick={() => handleThemeChange('dark')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.theme === 'dark'
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center justify-center mb-3">
                    <Moon className="h-8 w-8 text-blue-400" />
                  </div>
                  <p className="font-medium">{t('dark')}</p>
                  <p className="text-sm text-muted-foreground">{t('darkThemeDescription')}</p>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-card p-6 rounded-lg shadow-soft">
          <h2 className="text-2xl font-bold mb-6">{t('notifications')}</h2>
          
          <div className="space-y-4">
            {/* Email Notifications Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t('emailNotifications')}</p>
                <p className="text-sm text-muted-foreground">{t('emailNotificationsDescription')}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.emailNotifications}
                  onChange={(e) => setFormData({ ...formData, emailNotifications: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            {/* Course Updates Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t('courseUpdates')}</p>
                <p className="text-sm text-muted-foreground">{t('courseUpdatesDescription')}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.courseUpdates}
                  onChange={(e) => setFormData({ ...formData, courseUpdates: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="bg-card p-6 rounded-lg shadow-soft">
          <h2 className="text-2xl font-bold mb-6">{t('accountInformation')}</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">{t('name')}</p>
              <p className="font-medium text-lg">{user?.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t('email')}</p>
              <p className="font-medium text-lg">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t('role')}</p>
              <p className="font-medium text-lg capitalize">{user?.role}</p>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSavePreferences}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          <Save className="h-5 w-5" />
          {t('savePreferences')}
        </button>
      </motion.div>
    </div>
  );
};

export default SettingsPage;
