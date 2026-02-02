import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Profile from './components/Profile';
import MenuSection from './components/MenuSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#F9F5F0]">
      <Navbar />
      <Hero />
      <Profile />
      <MenuSection />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
