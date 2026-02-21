import React from 'react';
import './Divider.css';

const Divider = ({ 
  spacing = 'md',
  className = ''
}) => {
  const spacingClasses = {
    sm: 'divider-spacing-sm',
    md: 'divider-spacing-md',
    lg: 'divider-spacing-lg'
  };

  return (
    <div className={`divider-wrapper ${spacingClasses[spacing]} ${className}`}>
      <div className="divider-line"></div>
    </div>
  );
};

export default Divider;
