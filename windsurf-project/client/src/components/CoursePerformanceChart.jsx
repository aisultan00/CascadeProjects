// client/src/components/CoursePerformanceChart.jsx

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CoursePerformanceChart = ({ data }) => {
  const { t } = useLanguage();
  if (!data || data.length === 0) {
    return (
      <div className="bg-card p-6 rounded-lg shadow-soft text-center">
        <h3 className="text-xl font-bold mb-4">Course Performance</h3>
        <p className="text-muted-foreground">{t('noChartData')}</p>
      </div>
    );
  }

  return (
    <div className="bg-card p-6 rounded-lg shadow-soft">
      <h3 className="text-xl font-bold mb-4">Course Performance</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="students" fill="#8884d8" name={t('chartStudents')} />
          <Bar dataKey="revenue" fill="#82ca9d" name={t('chartRevenue')} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CoursePerformanceChart;
