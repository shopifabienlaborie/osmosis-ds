import React from 'react';
import './Navbar.css';
import lightIcon from '../../icons/light.svg';
import darkIcon from '../../icons/dark.svg';
import resetIconSrc from '../../icons/reset.svg';
import ImageReplacer from '../ImageReplacer/ImageReplacer.jsx';
import SegmentedControl from '../SegmentedControl/SegmentedControl.jsx';
import Button from '../Button/Button.jsx';

const LightIcon = () => (
  <img src={lightIcon} alt="" width="16" height="16" style={{display: 'block'}} />
);

const DarkIcon = () => (
  <img src={darkIcon} alt="" width="16" height="16" style={{display: 'block'}} />
);

const NavResetIcon = () => (
  <img src={resetIconSrc} alt="" width="16" height="16" style={{display: 'block'}} />
);

const Navbar = ({ 
  imageSrc = '',
  fileName = 'img_name.jpg',
  onImageChange,
  onImageReset,
  onReset,
  selectedView = 'grid',
  onViewChange,
  hideViewToggle = false,
  theme = 'light',
  onThemeChange,
  disabled = false,
  className = ''
}) => {
  return (
    <div className={`navbar-component ${disabled ? 'disabled' : ''} ${className}`}>
      <div className="navbar-outer">
        <div className="navbar-inner">
          <div className="navbar-left">
            <ImageReplacer
              imageSrc={imageSrc}
              fileName={fileName}
              onImageChange={onImageChange}
              onReset={onImageReset}
              disabled={disabled}
            />
          </div>

          {!hideViewToggle && (
            <div className="navbar-center">
              <SegmentedControl
                items={[
                  { value: 'grid', label: 'Stretch' },
                  { value: 'free', label: 'Scatter' },
                  { value: 'palette', label: 'Stain' }
                ]}
                value={selectedView}
                onChange={onViewChange}
                disabled={disabled}
              />
            </div>
          )}

          <div className="navbar-right">
            {onReset && (
              <Button
                iconBefore={<NavResetIcon />}
                label=""
                onClick={onReset}
                disabled={disabled}
              />
            )}
            <SegmentedControl
              items={[
                { value: 'light', iconBefore: <LightIcon /> },
                { value: 'dark', iconBefore: <DarkIcon /> }
              ]}
              value={theme}
              onChange={onThemeChange}
              disabled={disabled}
            />
          </div>

          <div className="navbar-inner-shadow"></div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
