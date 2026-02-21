import React from 'react';
import './Control.css';

const Control = ({ 
  label = 'Label',
  description = '',
  helperText = '',
  children,
  className = ''
}) => {
  return (
    <div className={`control-component ${className}`}>
      <div className="control-label-row">
        <div className="control-label-half control-label-half-left">
          <div className="control-label-spacer" />
          <div className="control-label-bracket">
            <div className="control-label-bracket-top" />
            <div className="control-label-bracket-bottom" />
          </div>
        </div>

        <div className="control-label-half control-label-half-right">
          <div className="control-label-bracket">
            <div className="control-label-bracket-top" />
            <div className="control-label-bracket-bottom" />
          </div>
          <div className="control-label-spacer" />
        </div>

        <span className="control-label-text">{label}</span>
      </div>

      <div className="control-content">
        {children}
      </div>

      {description && (
        <div className="control-description">
          {description}
        </div>
      )}

      {helperText && (
        <div className="control-helper-text">
          {helperText}
        </div>
      )}
    </div>
  );
};

export default Control;
