import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_DATA, IMAGES } from '../constants';
import SectionWatermark from './SectionWatermark';
import type { MenuCategory } from '../types';

const MenuSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(MENU_DATA[0].id);

  return (
    <section id="menu" className="relative py-32 bg-[#0B0B2E] text-white overflow-hidden">
      <SectionWatermark imageUrl={IMAGES.watermarkMenu} overlayClass="navy-overlay" />

      <div className="container mx-auto px-6 content-layer">
        <div className="text-center mb-20">
          <span className="text-[#C9A961] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">
            Gourmet Experience
          </span>
          <h2 className="text-7xl font-bold mb-6 uppercase tracking-tighter">The Culinary Menu</h2>
          <div className="w-32 h-1.5 bg-[#C9A961] mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-24">
          {MENU_DATA.map((cat: MenuCategory) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-12 py-4 rounded-full text-xs font-bold uppercase tracking-[0.3em] transition-all border-2 ${
                activeTab === cat.id
                  ? 'bg-[#C9A961] border-[#C9A961] text-white shadow-[0_20px_40px_rgba(201,169,97,0.3)] scale-110'
                  : 'bg-transparent border-white/20 text-white/50 hover:border-white hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto"
          >
            {MENU_DATA.find(c => c.id === activeTab)?.items.map((item, idx) => (
              <div
                key={idx}
                className="group cursor-default border-b border-white/10 pb-10 hover:border-[#C9A961] transition-all duration-500"
              >
                <div className="flex justify-between items-baseline mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-[#C9A961] transition-colors uppercase tracking-tight">
                    {item.name}
                  </h3>
                  <div className="h-px bg-white/10 flex-grow mx-8 opacity-20 group-hover:bg-[#C9A961] group-hover:opacity-100 transition-all"></div>
                  <span className="text-[#C9A961] font-bold text-sm tracking-widest uppercase">
                    Premium
                  </span>
                </div>
                <p className="text-white/60 text-lg italic font-light leading-relaxed max-w-lg">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MenuSection;
