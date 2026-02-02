// constants.tsx
import type { MenuCategory, ChefInfo } from './types';

/* ------------------------------------------------------------------ */
/* Assets (correct paths from project root)                            */
/* ------------------------------------------------------------------ */
import profileMain from './src/assets/images/profile-main.jpg';
import watermarkHero from './src/assets/images/watermark-hero.png';
import watermarkStory from './src/assets/images/watermark-story.png';
// watermark-menu.png doesn't exist, so we'll reuse watermark-story.png
import watermarkMenu from './src/assets/images/watermark-story.png';

export const IMAGES = {
  profileMain,
  watermarkHero,
  watermarkStory,
  watermarkMenu,
} as const;

/* ------------------------------------------------------------------ */
/* Chef Information                                                    */
/* ------------------------------------------------------------------ */
export const CHEF_INFO: ChefInfo = {
  name: 'Logo Koffi',
  role: 'Executive Chef & Founder',
  objective:
    'Work in an environment that encourages me to succeed and grow professionally, where I can use my skills and knowledge appropriately.',
  experience: [
    {
      title: 'Chef',
      organization: 'GC Royal Hotel',
      period: '03-01-2021 – 03-01-2023',
      description:
        'Directed high-capacity kitchen operations, ensuring quality of dishes and cost management.',
    },
    {
      title: 'Sous Chef',
      organization: 'Summer Hill Estate',
      period: '15-03-2020 – 10-01-2021',
      description:
        'Specialized in ingredient knowledge and aesthetic dish presentation.',
    },
  ],
  education: {
    degree: 'WASSCE',
    school: 'Akodessewa Senior High School',
    period: '2009 – 2011',
  },
  competencies: [
    'Mastery of cooking techniques',
    'Knowledge of ingredients',
    'Creativity',
    'Organization',
    'Stress management',
    'Communication skills',
    'Sense of taste and aesthetics',
  ],
  projects: [
    'Creativity',
    'Effective cost management',
    'Quality of dishes',
    'Team management',
    'Compliance with health and safety standards',
  ],
  contact: {
    phone: '+233 50 730 2344',
    email: 'logonoah2@gmail.com',
    address: 'GD-216-3408 Lucia Street, East Legon',
  },
};

/* ------------------------------------------------------------------ */
/* Menu Data                                                           */
/* ------------------------------------------------------------------ */
export const MENU_DATA: MenuCategory[] = [
  {
    id: 'breakfast',
    title: 'Breakfast',
    icon: '☕',
    description: 'Start your day right',
    items: [
      {
        name: 'Traditional Breakfast Platter',
        description: 'Eggs, bacon, sausage, toast, home fries',
      },
      {
        name: 'French Toast Supreme',
        description: 'Brioche, berries, maple syrup, whipped cream',
      },
      {
        name: 'Avocado Toast Deluxe',
        description: 'Multigrain bread, poached eggs, cherry tomatoes',
      },
    ],
  },
  {
    id: 'dinner',
    title: 'Dinner',
    icon: '🍷',
    description: 'Evening specialties',
    items: [
      {
        name: 'Grilled Ribeye Steak',
        description: '12oz ribeye, roasted vegetables, garlic butter',
      },
      {
        name: 'Pan-Seared Salmon',
        description: 'Atlantic salmon, lemon butter, asparagus',
      },
      {
        name: 'Lamb Chops',
        description: 'Herb-crusted, mashed potatoes, mint jus',
      },
    ],
  },
  {
    id: 'coffee',
    title: 'Coffee',
    icon: '🥤',
    description: 'Specialty brews',
    items: [
      {
        name: 'Signature Espresso',
        description: 'Rich, bold, perfectly balanced',
      },
      {
        name: 'Cappuccino',
        description: 'Espresso, steamed milk, foam art',
      },
      {
        name: 'Cold Brew',
        description: 'Smooth, refreshing, less acidic',
      },
    ],
  },
];