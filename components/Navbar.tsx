import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0B0B2E] py-4 shadow-2xl' : 'bg-transparent py-8'}`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div
          className="text-white text-3xl font-serif font-bold tracking-tighter cursor-pointer uppercase"
          onClick={() => scrollTo('hero')}
        >
          LOGO KOFFI<span className="text-[#C9A961]">.</span>
        </div>
        <div className="hidden md:flex space-x-10 text-white font-bold text-xs tracking-widest uppercase">
          {['profile', 'menu', 'contact'].map(item => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="hover:text-[#C9A961] transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
        <button className="bg-[#C9A961] text-white px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#0B0B2E] transition-all shadow-lg">
          Book Table
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
