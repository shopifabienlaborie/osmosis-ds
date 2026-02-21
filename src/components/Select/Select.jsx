import React from 'react';
import './Select.css';
import diceIcon from '../../icons/dice.svg';
import selectIcon from '../../icons/select.svg';

const Select = ({ 
  value = '',
  onChange,
  options = [],
  placeholder = 'Select...',
  icon = false,
  iconDynamic = false,
  iconOnly = false,
  disabled = false,
  fullWidth = false,
  className = ''
}) => {
  const selectRef = React.useRef(null);

  const DefaultIcon = () => (
    <img src={diceIcon} alt="" width="16" height="16" style={{display: 'block'}} />
  );

  const SelectIndicator = () => (
    <img src={selectIcon} alt="" width="16" height="16" style={{display: 'block'}} />
  );

  const renderIcon = (iconProp) => {
    if (iconProp === true) return <DefaultIcon />;
    if (iconProp === false || !iconProp) return null;
    return iconProp;
  };

  const selectedOption = options.find(opt => opt.value === value);
  const displayLabel = selectedOption ? (selectedOption.displayLabel || selectedOption.label) : placeholder;
  const isPlaceholder = !selectedOption;
  
  const displayIcon = iconDynamic && selectedOption?.icon 
    ? selectedOption.icon 
    : icon;

  const handleSelectChange = (e) => {
    if (!disabled && onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div className={`select-component ${fullWidth ? 'full-width' : ''} ${iconOnly ? 'icon-only' : ''} ${disabled ? 'disabled' : ''} ${className}`}>
      <div className="select-outer">
        <div className="select-inner">
          {displayIcon && (
            <span className="select-icon">
              {renderIcon(displayIcon)}
            </span>
          )}
          {!iconOnly && (
            <span className={`select-label ${isPlaceholder ? 'placeholder' : ''}`}>
              {displayLabel}
            </span>
          )}
          {!iconOnly && (
            <span className="select-icon">
              <SelectIndicator />
            </span>
          )}
        </div>
      </div>
      
      <select
        ref={selectRef}
        value={value}
        onChange={handleSelectChange}
        disabled={disabled}
        className="select-native"
      >
        {placeholder && !value && (
          <option value="" disabled>{placeholder}</option>
        )}
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;
