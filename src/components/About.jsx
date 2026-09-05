import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import pictureImg from '../assets/Portfolio/picture.png';

const Hero = () => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const contentRef = useRef(null);

  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(90);

  const developerRoles = [
    'Full-Stack Developer',
    'Web Developer',
    'Freelancer',
  ];

  const marqueeRoles = [
    'FULL-STACK DEVELOPER',
    'WEB DEVELOPER',
    'FREELANCER',
  ];

  // Dynamic Typewriter Animation for developer roles
  useEffect(() => {
    const currentRole = developerRoles[roleIndex % developerRoles.length];

    const handleTyping = () => {
      if (!isDeleting) {
        const nextText = currentRole.substring(0, currentText.length + 1);
        setCurrentText(nextText);
        setTypingSpeed(90);

        if (nextText === currentRole) {
          setTypingSpeed(1800); // Pause on complete word
          setIsDeleting(true);
        }
      } else {
        const nextText = currentRole.substring(0, currentText.length - 1);
        setCurrentText(nextText);
        setTypingSpeed(45); // Faster backspacing

        if (nextText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % developerRoles.length);
          setTypingSpeed(400); // Brief pause before next word
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed, developerRoles]);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;
    if (!section || !card || !content) return;

    // --- GSAP CINEMATIC ENTRANCE ANIMATION ---
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    const header = document.querySelector('header');
    if (header) {
      tl.fromTo(
        header,
        { y: -60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 }
      );
    }

    tl.fromTo(
      content.querySelectorAll('.hero-anim-item'),
      { y: 40, opacity: 0, filter: 'blur(8px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, stagger: 0.1 },
      header ? '-=0.6' : 0
    ).fromTo(
      card,
      { scale: 0.8, opacity: 0, rotationY: 25, rotationX: -10 },
      { scale: 1, opacity: 1, rotationY: 0, rotationX: 0, duration: 1.3, ease: 'back.out(1.2)' },
      '-=0.8'
    );

    // --- 3D TILT PHYSICS & HOLOGRAPHIC GLARE ---
    const xTilt = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power3.out' });
    const yTilt = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power3.out' });
    const glareX = gsap.quickTo(glareRef.current, 'x', { duration: 0.3, ease: 'power2.out' });
    const glareY = gsap.quickTo(glareRef.current, 'y', { duration: 0.3, ease: 'power2.out' });

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
      const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;

      const rotateX = -((y - cardCenterY) / (cardRect.height / 2)) * 14;
      const rotateY = ((x - cardCenterX) / (cardRect.width / 2)) * 14;

      xTilt(rotateY);
      yTilt(rotateX);

      glareX(x - cardRect.left - cardRect.width / 2);
      glareY(y - cardRect.top - cardRect.height / 2);
    };

    const handleMouseLeave = () => {
      xTilt(0);
      yTilt(0);
    };

    section.addEventListener('mousemove', handleMouseMove);
    section.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex flex-col justify-between select-none"
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
      `}</style>

      {/* 1. Cinematic Background Gradient & Ambient Marquee */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/85 to-[#050505] z-0">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.06]">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...marqueeRoles, ...marqueeRoles].map((role, idx) => (
              <span key={idx} className="text-[13vw] font-black text-red-600 mx-10 uppercase tracking-tighter">
                {role} &bull;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Red Ambient Radial Glow Spots */}
      <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-[550px] h-[550px] bg-red-900/15 rounded-full blur-[150px] pointer-events-none"></div>

      {/* 2. Main Content Layer */}
      <div
        ref={contentRef}
        className="relative z-20 w-full px-4 sm:px-6 md:px-12 lg:px-16 h-full flex flex-col justify-start lg:justify-between pt-20 sm:pt-24 lg:pt-28 pb-12 my-auto"
      >
        {/* Main Center 3-Column Layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 items-center gap-6 lg:gap-8 w-full">
          {/* Top Section: Badges + Name + Typing Header (order-1 on mobile, part of left col on desktop) */}
          <div className="order-1 lg:order-1 lg:col-span-5 flex flex-col items-center lg:items-start space-y-4 sm:space-y-5 text-center lg:text-left w-full">
            {/* Badges Row */}
            <div className="hero-anim-item flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="px-2.5 py-0.5 bg-red-600 text-white font-black text-[11px] rounded tracking-widest shadow-[0_0_20px_rgba(229,9,20,0.8)]">
               ABOUT ME
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-green-950/60 border border-green-500/40 text-green-400 rounded-full font-bold shadow-[0_0_15px_rgba(34,197,94,0.2)] text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                AVAILABLE FOR HIRE
              </span>
            </div>

            {/* Name & Typing Header */}
            <div className="hero-anim-item space-y-1 w-full">
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.95] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
                Naveenkumar R
              </h1>
              <div className="h-9 sm:h-12 flex items-center justify-center lg:justify-start">
                <span className="text-base sm:text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 drop-shadow-[0_0_25px_rgba(220,38,38,0.5)]">
                  {currentText}
                </span>
                <span className="inline-block w-[3px] h-5 sm:h-8 bg-red-500 ml-1.5 animate-pulse rounded-full shadow-[0_0_12px_#ef4444]"></span>
              </div>
            </div>
          </div>

          {/* Profile Card + Social Links (order-2 on mobile: right after name/typing, center column on desktop) */}
          <div className="order-2 lg:order-2 lg:col-span-4 flex flex-col items-center perspective-[1200px] w-full my-2 lg:my-0 gap-5">
            <div
              ref={cardRef}
              className="relative group transform-gpu transition-transform duration-100 ease-out will-change-transform"
            >
              {/* Red Neon Back Glow */}
              <div className="absolute -inset-3 bg-gradient-to-r from-red-600/70 via-rose-600/40 to-purple-600/20 rounded-3xl blur-3xl opacity-90 group-hover:opacity-100 animate-pulse duration-1000"></div>

              {/* Poster Card */}
              <div className="relative w-[210px] sm:w-[260px] md:w-[320px] p-2.5 sm:p-3.5 bg-gradient-to-b from-[#1c1c1c] via-[#141414] to-[#0d0d0d] backdrop-blur-2xl rounded-2xl border border-red-600/40 shadow-[0_40px_80px_rgba(0,0,0,0.95)] overflow-hidden">
                {/* Subtle Dynamic Glare Layer */}
                <div
                  ref={glareRef}
                  className="absolute inset-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none transform-gpu z-40"
                ></div>

                {/* Inner Image Frame */}
                <div className="relative w-full h-[260px] sm:h-[320px] md:h-[400px] rounded-xl overflow-hidden bg-gradient-to-b from-neutral-900/90 via-[#181818] to-black flex items-center justify-center">
                  <img
                    src={pictureImg}
                    alt="Naveenkumar Portrait"
                    className="w-full h-full object-contain sm:object-cover object-top filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)] group-hover:scale-[1.03] transition-transform duration-500 will-change-transform"
                    loading="eager"
                  />
                  {/* Subtle Bottom Vignette */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="hero-anim-item flex items-center justify-center gap-3 pt-0.5">
              <a
                href="https://github.com/naveen18072002"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-xl bg-[#141414]/90 border border-white/10 hover:border-red-500/50 flex items-center justify-center text-white/70 hover:text-red-400 hover:bg-red-600/10 transition-all duration-300 shadow-md hover:scale-110 active:scale-95 group"
                title="GitHub"
              >
                <svg className="w-5 h-5 fill-current group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/naveenkumar-r-7072a7277"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-xl bg-[#141414]/90 border border-white/10 hover:border-red-500/50 flex items-center justify-center text-white/70 hover:text-red-400 hover:bg-red-600/10 transition-all duration-300 shadow-md hover:scale-110 active:scale-95 group"
                title="LinkedIn"
              >
                <svg className="w-5 h-5 fill-current group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.55a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/_naveen_390"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-10 h-10 rounded-xl bg-[#141414]/90 border border-white/10 hover:border-red-500/50 flex items-center justify-center text-white/70 hover:text-red-400 hover:bg-red-600/10 transition-all duration-300 shadow-md hover:scale-110 active:scale-95 group"
                title="Instagram"
              >
                <svg className="w-5 h-5 fill-current group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Bottom Section: Tech Pills, Description, Buttons (order-3 on mobile, continues left col on desktop) */}
          <div className="order-3 lg:order-1 lg:col-span-5 flex flex-col items-center lg:items-start space-y-4 sm:space-y-5 text-center lg:text-left w-full">
            {/* Description Narrative */}
            <p className="hero-anim-item text-xs sm:text-sm md:text-base text-white/80 font-light leading-relaxed max-w-xl drop-shadow text-center lg:text-left">
              Aspiring Full-Stack Developer with hands-on experience engineering scalable RESTful microservices with Spring Boot and creating dynamic, high-performance web applications using React and Angular. Dedicated to clean architecture, robust databases, and impactful software craftsmanship.
            </p>

            {/* Quick Tech Pill Tags */}
            <div className="hero-anim-item flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 bg-red-500/10 border border-red-500/30 rounded text-red-400 font-semibold text-[11px] sm:text-xs">
                React & Angular
              </span>
              <span className="px-2.5 py-1 bg-red-500/10 border border-red-500/30 rounded text-red-400 font-semibold text-[11px] sm:text-xs">
                Java & Spring Boot
              </span>
              <span className="px-2.5 py-1 bg-red-500/10 border border-red-500/30 rounded text-red-400 font-semibold text-[11px] sm:text-xs">
                Oracle SQL & MySQL
              </span>
            </div>

            {/* Action Buttons: Netflix Play & Info Styling */}
            <div className="hero-anim-item flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 w-full sm:w-auto">
              <a
                href="#projects"
                className="px-6 sm:px-8 py-3 bg-white text-black font-extrabold text-xs uppercase tracking-widest rounded hover:bg-red-600 hover:text-white transition-all duration-300 shadow-[0_10px_35px_rgba(255,255,255,0.25)] flex items-center justify-center gap-2.5 hover:scale-105 active:scale-95 group"
              >
                <svg className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                View Projects
              </a>
              <a
                href="https://drive.google.com/file/d/1O1Zx_zJOVfq_p60hUzZI5R9Lv_eAhiQc/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 sm:px-8 py-3 bg-neutral-900/80 text-white border border-white/20 font-bold text-xs uppercase tracking-widest rounded hover:bg-neutral-800 hover:border-red-500/50 transition-all duration-300 shadow-xl backdrop-blur-md flex items-center justify-center gap-2.5 hover:scale-105 active:scale-95 cursor-pointer group/btn"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2 group-hover/btn:translate-y-0.5 transition-transform" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
            </div>
          </div>

          {/* Bento Specs & Accolades Showcase (order-4 on mobile, right column on desktop) */}
          <div className="order-4 lg:order-3 hero-anim-item lg:col-span-3 flex flex-col items-center lg:items-end space-y-4 text-center lg:text-right w-full">
            {/* Quick Metrics Bento */}
            <div className="w-full max-w-xs sm:max-w-sm lg:max-w-xs grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="p-3 sm:p-3.5 bg-[#0e0e0e]/90 backdrop-blur-2xl border border-white/10 rounded-xl text-center">
                <div className="text-base sm:text-xl font-black text-red-500 tracking-tight">3+</div>
                <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-white/50">Projects Built</div>
              </div>
              <div className="p-3 sm:p-3.5 bg-[#0e0e0e]/90 backdrop-blur-2xl border border-white/10 rounded-xl text-center">
                <div className="text-base sm:text-xl font-black text-red-500 tracking-tight">50+</div>
                <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-white/50">LeetCode Solved</div>
              </div>
              <div className="p-3 sm:p-3.5 bg-[#0e0e0e]/90 backdrop-blur-2xl border border-white/10 rounded-xl text-center">
                <div className="text-base sm:text-xl font-black text-red-500 tracking-tight">5+</div>
                <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-white/50">Tech Mastered</div>
              </div>
              <div className="p-3 sm:p-3.5 bg-[#0e0e0e]/90 backdrop-blur-2xl border border-white/10 rounded-xl text-center">
                <div className="text-base sm:text-xl font-black text-red-500 tracking-tight">100+</div>
                <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-white/50">Coding Hours</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;