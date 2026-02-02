import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionWatermark from './SectionWatermark';
import { IMAGES } from '../constants';

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0B0B2E]"
    >
      <SectionWatermark imageUrl={IMAGES.watermarkHero} overlayClass="hero-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="content-layer text-center px-6 max-w-6xl"
      >
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[#C9A961] text-sm font-bold tracking-[0.6em] uppercase mb-8 block drop-shadow-lg"
        >
          Accra, Ghana
        </motion.span>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-7xl md:text-[10rem] text-white font-bold tracking-tighter mb-6 uppercase leading-none hero-glow"
        >
          LOGO KOFFI
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="inline-block"
        >
          <div className="h-1 w-40 bg-gradient-to-r from-transparent via-[#C9A961] to-transparent mb-8 mx-auto"></div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-xl md:text-3xl text-white font-light tracking-[0.3em] uppercase italic font-serif subtitle-glow"
        >
          Executive Chef Logo Koffi
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 flex justify-center gap-6"
        >
          <button
            onClick={() =>
              document.getElementById('profile')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="bg-white text-[#0B0B2E] px-14 py-5 rounded-full text-sm font-bold uppercase tracking-widest shadow-[0_20px_60px_rgba(201,169,97,0.3)] hover:bg-[#C9A961] hover:text-white hover:shadow-[0_20px_80px_rgba(201,169,97,0.5)] transition-all duration-500 hover:scale-105"
          >
            The Journey
          </button>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-[#C9A961] w-12 h-12 animate-bounce drop-shadow-[0_0_10px_rgba(201,169,97,0.5)]" />
      </motion.div>
    </section>
  );
};

export default Hero;