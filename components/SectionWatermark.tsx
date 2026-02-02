import React from 'react';
import Img from './Img';
import type { SectionWatermarkProps } from '../types';

const SectionWatermark: React.FC<SectionWatermarkProps> = ({
  imageUrl,
  overlayClass = 'navy-overlay',
}) => (
  <div className="watermark-container" aria-hidden="true">
    <Img 
      src={imageUrl} 
      className="watermark-img animate-zoom" 
      alt="" 
      aria-hidden="true"
      loading="eager"
    />
    <div className={`absolute inset-0 ${overlayClass}`} aria-hidden="true" />
  </div>
);

export default SectionWatermark;