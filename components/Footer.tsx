import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0B2E] text-white py-20 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl font-serif font-bold mb-8 uppercase tracking-tighter">
          LOGO KOFFI<span className="text-[#C9A961]">.</span>
        </h2>
        <p className="text-[#C9A961] text-sm tracking-[0.5em] uppercase font-bold mb-12 block">
          East Legon • Lucia Street • Accra
        </p>
        <div className="flex justify-center gap-12 mb-16">
          <a
            href="#"
            aria-label="Instagram"
            className="hover:text-[#C9A961] transition-all hover:scale-125"
          >
            <Instagram className="w-7 h-7" />
          </a>
          <a
            href="#"
            aria-label="Facebook"
            className="hover:text-[#C9A961] transition-all hover:scale-125"
          >
            <Facebook className="w-7 h-7" />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="hover:text-[#C9A961] transition-all hover:scale-125"
          >
            <Twitter className="w-7 h-7" />
          </a>
        </div>
        <div className="w-full h-px bg-white/10 mb-12 max-w-4xl mx-auto"></div>
        <p className="text-white/30 text-[11px] tracking-[0.4em] uppercase font-semibold">
          &copy; {new Date().getFullYear()} Logo Koffi Authentic Cuisine. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
