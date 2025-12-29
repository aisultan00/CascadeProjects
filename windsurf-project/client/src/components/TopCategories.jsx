// client/src/components/TopCategories.jsx

import React from 'react';
import useFetch from '../hooks/useFetch';
import categoriesService from '../services/categories.service';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tag } from 'lucide-react';
import SkeletonLoader from './Loader';

const TopCategories = () => {
  const { data: categoriesData, loading, error } = useFetch(categoriesService.getAll);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Top Categories</h2>

        {error && (
          <p className="text-center text-red-500 mb-4">
            Failed to load categories.
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-4">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <SkeletonLoader key={i} className="h-12 w-32 rounded-full" />
            ))
          ) : (
            categoriesData?.categories?.map((category, index) => (
              <motion.div
                key={category._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/courses?category=${category.slug}`}
                  className="flex items-center bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors px-6 py-3 rounded-full text-lg font-medium"
                >
                  <Tag className="h-5 w-5 mr-2" />
                  {category.name}
                </Link>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default TopCategories;
