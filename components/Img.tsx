import React, { useState, useEffect } from 'react';
import type { ImgProps } from '../types';

const Img: React.FC<ImgProps> = ({ src, alt = '', className = '', ...props }) => {
  const [imgSrc, setImgSrc] = useState<string | undefined>(src);
  useEffect(() => setImgSrc(src), [src]);
  const handleError = () => setImgSrc('/placeholder.svg');
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={handleError}
      draggable={false}
      {...props}
    />
  );
};

export default Img;
