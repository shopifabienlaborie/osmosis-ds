import React from 'react';
import './Slider.css';

const Slider = ({ 
  value = 50,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  showPercentage = false,
  disabled = false,
  className = '',
  TextField
}) => {
  const [textValue, setTextValue] = React.useState(String(value));
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    const displayValue = String(value);
    setTextValue(displayValue);
    setError(false);
  }, [value, showPercentage]);

  const handleSliderChange = (e) => {
    if (!disabled && onChange) {
      const newValue = Number(e.target.value);
      onChange(newValue);
    }
  };

  const handleTextFieldChange = (newValue) => {
    setTextValue(newValue.replace(/%/g, ''));
    setError(false);
  };

  const handleTextFieldBlur = () => {
    if (!disabled && onChange) {
      let numericValue = textValue.replace(/%/g, '').trim();
      
      const parsed = Number(numericValue);
      
      if (isNaN(parsed) || numericValue === '') {
        setTextValue(showPercentage ? String(value) : String(value));
        setError(true);
        setTimeout(() => setError(false), 1000);
      } else {
        const clampedValue = Math.max(min, Math.min(max, parsed));
        onChange(clampedValue);
        setTextValue(String(clampedValue));
      }
    }
  };

  const displayValue = showPercentage ? `${textValue}%` : textValue;

  return (
    <div className={`slider-component ${disabled ? 'disabled' : ''} ${className}`}>
      <div className="slider-track-container">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleSliderChange}
          disabled={disabled}
          className="slider-input"
        />
      </div>
      {TextField ? (
        <div className="slider-text-field-wrapper">
          <TextField
            type="text"
            value={textValue}
            onChange={handleTextFieldChange}
            onBlur={handleTextFieldBlur}
            disabled={disabled}
            error={error}
            suffix={showPercentage ? '%' : ''}
            className="slider-text-field"
          />
        </div>
      ) : (
        <div className="slider-value-container">
          <div className="slider-value-display">
            {displayValue}
          </div>
        </div>
      )}
    </div>
  );
};

export default Slider;
