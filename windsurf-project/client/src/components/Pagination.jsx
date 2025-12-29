// client/src/components/Pagination.jsx

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center items-center space-x-4 mt-8">
      <button 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1}
        className="p-2 rounded-md bg-card text-card-foreground hover:bg-muted disabled:opacity-50"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <div className="flex items-center space-x-2">
        {pageNumbers.map(number => (
          <button 
            key={number} 
            onClick={() => onPageChange(number)} 
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              currentPage === number 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-card hover:bg-muted'
            }`}
          >
            {number}
          </button>
        ))}
      </div>
      <button 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages}
        className="p-2 rounded-md bg-card text-card-foreground hover:bg-muted disabled:opacity-50"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
};

export default Pagination;
