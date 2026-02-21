import React from 'react';
import './ImageReplacer.css';
import replaceIcon from '../../icons/replace.svg';
import imgIcon from '../../icons/img.svg';

const ImageReplacer = ({ 
  imageSrc = '',
  fileName = 'No image selected',
  onImageChange,
  onReset,
  accept = 'image/*',
  disabled = false,
  className = ''
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [currentImage, setCurrentImage] = React.useState(imageSrc);
  const [currentFileName, setCurrentFileName] = React.useState(fileName);
  const fileInputRef = React.useRef(null);

  React.useEffect(() => {
    setCurrentImage(imageSrc);
  }, [imageSrc]);

  React.useEffect(() => {
    setCurrentFileName(fileName);
  }, [fileName]);

  const truncateFileName = (name) => {
    if (!name) return 'No image selected';
    if (name.length <= 32) return name;
    
    const lastDot = name.lastIndexOf('.');
    if (lastDot > 0 && name.length - lastDot <= 5) {
      const ext = name.substring(lastDot);
      const nameWithoutExt = name.substring(0, lastDot);
      const truncated = nameWithoutExt.substring(0, 32 - ext.length - 3);
      return `${truncated}...${ext}`;
    }
    
    return name.substring(0, 29) + '...';
  };

  const ReplaceIcon = () => (
    <img src={replaceIcon} alt="" width="16" height="16" style={{display: 'block'}} />
  );

  const handleClick = () => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    
    setCurrentImage(previewUrl);
    setCurrentFileName(file.name);

    if (onImageChange) {
      onImageChange(file, previewUrl);
    }

    e.target.value = '';
  };

  const handleReset = (e) => {
    e.stopPropagation();
    
    setCurrentImage('');
    setCurrentFileName('No image selected');
    
    if (onReset) {
      onReset();
    }
  };

  return (
    <div 
      className={`image-replacer ${isHovered ? 'hover' : ''} ${disabled ? 'disabled' : ''} ${className}`}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        disabled={disabled}
        style={{ display: 'none' }}
        aria-label="Upload image"
      />

      <div className="image-replacer-thumbnail">
        {currentImage ? (
          <img 
            src={currentImage} 
            alt={currentFileName}
            className="image-replacer-image"
          />
        ) : (
          <div className="image-replacer-placeholder">
            <img src={imgIcon} alt="" width="20" height="20" style={{display: 'block'}} />
          </div>
        )}
        <div className="image-replacer-thumbnail-shadow"></div>
      </div>

      <div className="image-replacer-filename">
        {truncateFileName(currentFileName)}
      </div>

      {currentImage && (
        <button
          className="image-replacer-reset"
          onClick={handleReset}
          disabled={disabled}
          type="button"
          aria-label="Replace image"
        >
          <ReplaceIcon />
        </button>
      )}

      {isHovered && <div className="image-replacer-hover-overlay"></div>}
    </div>
  );
};

export default ImageReplacer;
