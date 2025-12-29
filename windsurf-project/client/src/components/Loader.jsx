// client/src/components/Loader.jsx

import React from 'react';

/**
 * A simple skeleton loader component.
 * Can be used as a placeholder while content is loading.
 */
const SkeletonLoader = ({ className }) => {
  return (
    <div className={`animate-skeleton-loading bg-muted rounded-md ${className}`} />
  );
};

/**
 * A full-page loader component.
 */
export const FullPageLoader = () => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-background/80 z-50">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    )
}

export default SkeletonLoader;
