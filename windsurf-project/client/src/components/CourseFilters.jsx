// client/src/components/CourseFilters.jsx

import React from 'react';
import { Search, Sliders } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CourseFilters = ({ categories, onFilterChange, onSortChange, onSearch }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-card p-6 rounded-lg shadow-soft mb-8">
      <div className="grid md:grid-cols-3 gap-6">
        {/* Search Bar */}
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input 
            type="text" 
            placeholder={t('searchForCourses')} 
            onChange={(e) => onSearch(e.target.value)} 
            className="w-full pl-10 pr-4 py-2 bg-background border border-muted rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        {/* Sorting Dropdown */}
        <div>
          <select 
            onChange={(e) => onSortChange(e.target.value)} 
            className="w-full px-4 py-2 bg-background border border-muted rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
          >
            <option value="">{t('sortBy')}</option>
            <option value="price_asc">{t('priceLowToHigh')}</option>
            <option value="price_desc">{t('priceHighToLow')}</option>
            <option value="rating_desc">{t('ratingHighToLow')}</option>
            <option value="popularity_desc">{t('popularity')}</option>
          </select>
        </div>
      </div>

      {/* Category Filters */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3 flex items-center"><Sliders className="h-5 w-5 mr-2"/> {t('categories')}</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => onFilterChange('')} className="px-4 py-2 text-sm font-medium bg-secondary text-secondary-foreground rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">{t('all')}</button>
          {categories?.map(category => (
            <button 
              key={category._id} 
              onClick={() => onFilterChange(category.slug)} 
              className="px-4 py-2 text-sm font-medium bg-secondary text-secondary-foreground rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseFilters;
