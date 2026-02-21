import React from 'react';
import './Button.css';
import diceIcon from '../../icons/dice.svg';

const Button = ({ 
  variant = 'plain',
  size = 'default',
  iconBefore = false,
  iconAfter = false,
  label = 'Label',
  onClick,
  disabled = false,
  fullWidth = false,
  active = false,
  className = ''
}) => {
  const DefaultIcon = () => (
    <img src={diceIcon} alt="" width="16" height="16" style={{display: 'block'}} />
  );
  
  const renderIcon = (icon) => {
    if (icon === true) return <DefaultIcon />;
    if (icon === false) return null;
    return icon;
  };

  return (
    <button
      className={`button-component ${size === 'large' ? 'large' : ''} ${fullWidth ? 'full-width' : ''} ${active ? 'active' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      <div className="button-outer">
        <div className="button-inner">
          {iconBefore && <span className="button-icon">{renderIcon(iconBefore)}</span>}
          {label && <span className="button-label">{label}</span>}
          {iconAfter && <span className="button-icon">{renderIcon(iconAfter)}</span>}
        </div>
      </div>
    </button>
  );
};

export default Button;
