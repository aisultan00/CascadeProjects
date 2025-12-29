// client/src/components/ProgressBar.jsx

import React from 'react';

/**
 * A component to display a progress bar.
 */
const ProgressBar = ({ progress }) => {
  return (
    <div className="w-full bg-muted rounded-full h-2.5">
      <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
    </div>
  );
};

export default ProgressBar;
