import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const sectionIds = ['about', 'education', 'experience', 'skills', 'projects', 'contact'];

    const handleScroll = () => {
      // 1. When at the top of the window
      if (window.scrollY < 100) {
        setActiveSection('about');
        setScrolled(false);
        return;
      } else {
        setScrolled(true);
      }

      // 2. When scrolled near the bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection('contact');
        return;
      }

      // 3. Detect current section in the viewport
      const triggerLine = window.innerHeight * 0.38;
      let current = 'about';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerLine) {
            current = id;
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 pointer-events-auto ${
        scrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.85)] py-4'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-6'
      }`}
    >
      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-16 flex items-center justify-between">
        {/* Left End: Brand Logo */}
        <a
          href="#about"
          onClick={() => setActiveSection('about')}
          className="text-xl sm:text-2xl font-black text-red-600 tracking-tighter flex items-center gap-2 drop-shadow-[0_2px_15px_rgba(229,9,20,0.9)] hover:scale-105 transition-transform"
        >
          Naveenkumar
        </a>

        {/* Right End: CTA Button & Nav Links */}
        <div className="flex items-center gap-3 sm:gap-6 md:gap-8">
          {/* Hire Me CTA Button */}
          <a
            href="#contact"
            onClick={() => setActiveSection('contact')}
            className="px-3.5 py-1.5 sm:px-5 sm:py-2 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-[11px] sm:text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.6)] hover:scale-105 active:scale-95"
          >
            Hire Me
          </a>

          {/* Desktop Navigation Links with Active Red Text & Glow Underline */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono uppercase tracking-widest">
            {navLinks.map((link) => {
              const linkId = link.href.replace('#', '');
              const isActive = activeSection === linkId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveSection(linkId)}
                  className={`transition-all duration-300 relative group py-1.5 font-semibold ${
                    isActive
                      ? 'text-red-500 font-bold drop-shadow-[0_0_12px_rgba(239,68,68,0.9)]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.name}
                  {/* Glowing Underline Indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-red-600 transition-all duration-300 shadow-[0_0_8px_#ef4444] ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                    }`}
                  ></span>
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white/80 hover:text-white p-1 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0c0c]/98 border-b border-red-600/30 backdrop-blur-xl px-6 py-4 mt-2 transition-all">
          <nav className="flex flex-col gap-3 text-xs font-mono uppercase tracking-widest text-white/80">
            {navLinks.map((link) => {
              const linkId = link.href.replace('#', '');
              const isActive = activeSection === linkId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveSection(linkId);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 border-b border-white/5 transition-colors flex items-center justify-between ${
                    isActive ? 'text-red-500 font-bold' : 'text-white/75 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_8px_#ef4444]"></span>}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
