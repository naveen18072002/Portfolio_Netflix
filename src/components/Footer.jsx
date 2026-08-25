import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#050505] text-white py-6 md:py-8 px-4 sm:px-6 md:px-12 lg:px-16 border-t border-white/10 select-none relative z-10 overflow-hidden">
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] sm:text-[11px] font-mono text-white/40 uppercase tracking-widest text-center md:text-left">
        <p>&copy;{new Date().getFullYear()}. ALL RIGHTS RESERVED.</p>
        <p className="text-white/80">
          DESIGNED BY <span className="text-red-500 font-bold">NAVEENKUMAR R</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;