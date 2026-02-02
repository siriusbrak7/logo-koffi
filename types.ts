export interface MenuItem {
  name: string;
  description: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  items: MenuItem[];
}

export interface GalleryImage {
  url: string;
  alt: string;
  caption: string;
}

export interface ChefExperience {
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface EducationRecord {
  degree: string;
  school: string;
  period: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
}

export interface ChefInfo {
  name: string;
  role: string;
  objective: string;
  experience: ChefExperience[];
  education: EducationRecord;
  competencies: string[];
  projects: string[];
  contact: ContactInfo;
}

// Component prop interfaces
import type { ImgHTMLAttributes } from 'react';

export interface ImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
}

export interface SectionWatermarkProps {
  imageUrl: string;
  overlayClass?: string;
}
