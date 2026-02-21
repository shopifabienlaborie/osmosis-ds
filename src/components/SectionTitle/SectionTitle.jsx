import React from 'react';
import './SectionTitle.css';
import backIcon from '../../icons/back.svg';

const SectionTitle = ({
  label = 'Section title',
  level = 1,
  defaultOpened = true,
  onToggle,
  onClick,
  className = ''
}) => {
  const [opened, setOpened] = React.useState(defaultOpened);

  const handleClick = () => {
    if (level === 2) {
      if (onClick) onClick();
      return;
    }
    const next = !opened;
    setOpened(next);
    if (onToggle) onToggle(next);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  const ChevronIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M5.5 6.5H6.5V7.5H7.5V8.5H8.5V7.5H9.5V6.5H10.5V5.5H11.5V7.5H10.5V8.5H9.5V9.5H8.5V10.5H7.5V9.5H6.5V8.5H5.5V7.5H4.5V5.5H5.5V6.5Z"
        fill="currentColor"
      />
    </svg>
  );

  const BackIcon = () => (
    <img src={backIcon} alt="" width="16" height="16" style={{display: 'block'}} />
  );

  if (level === 2) {
    return (
      <div
        className={`section-title-component level-2 ${className}`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={label}
      >
        <div className="section-title-icon">
          <BackIcon />
        </div>
        <span className="section-title-label">{label}</span>
      </div>
    );
  }

  return (
    <div
      className={`section-title-component ${opened ? 'opened' : 'closed'} ${className}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={opened}
      aria-label={label}
    >
      <span className="section-title-label">{label}</span>
      <div className="section-title-icon">
        <ChevronIcon />
      </div>
    </div>
  );
};

export default SectionTitle;
