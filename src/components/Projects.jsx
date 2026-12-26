import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    title: 'Restaurant Management System',
    category: 'FullStack Web Application',
    description:
      'My Restaurant is a full-stack web application that allows users to browse a menu, place orders, and manage their dining experience. It features a responsive design, user authentication, and an admin panel for managing menu items and orders.',
    tags: ['React', 'Spring Boot', 'MySQL', 'Tailwind CSS', 'REST APIs'],
    github: 'https://github.com/naveen18072002/Restaurant',
    live: 'https://naveen-restaurant.liveserver.workers.dev',
  },
  {
    title: 'HR Management System',
    category: 'FullStack Web Application',
    description:
      'My HRMS is a full-stack web application that allows users to manage human resources, including employee information, payroll, and attendance tracking. It features a responsive design, user authentication, and an admin panel for managing HR-related tasks.',
    tags: ['Angular', 'Spring Boot', 'MySQL', 'Tailwind CSS', 'REST APIs'],
    github: 'https://github.com/naveen18072002/HRMS',
    live: 'https://naveen-hrms.liveserver.workers.dev',
  },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || cardRefs.current.length === 0) return;

    gsap.fromTo(
      cardRefs.current,
      { y: 40, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    const cards = cardRefs.current;
    const cleanups = [];

    cards.forEach((card) => {
      if (!card) return;
      const handleMouseMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      };

      card.addEventListener('mousemove', handleMouseMove);
      cleanups.push(() => card.removeEventListener('mousemove', handleMouseMove));
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#050505] text-white py-20 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 flex flex-col justify-center select-none overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[170px] pointer-events-none"></div>
      <div className="absolute bottom-10 -left-20 w-[600px] h-[600px] bg-red-900/15 rounded-full blur-[170px] pointer-events-none"></div>

      {/* Background Watermark Text */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-full flex justify-center pointer-events-none z-0 opacity-10">
        <h1
          className="text-[20vw] leading-[0.75] font-black text-red-600 uppercase tracking-tighter select-none scale-y-[1.3] whitespace-nowrap"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          PROJECTS
        </h1>
      </div>

      <div className="relative z-10 w-full space-y-8 md:space-y-10">
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
            <span className="text-red-500 font-bold">PROJECTS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.95] uppercase">
            FEATURED <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-700 drop-shadow-[0_0_35px_rgba(229,9,20,0.5)]">
              PROJECTS.
            </span>
          </h2>
        </div>

        {/* Responsive Grid with Automatic Alignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full items-stretch">
          {projectsData.map((project, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className="p-6 sm:p-8 rounded-3xl bg-[#0e0e0e]/95 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col justify-between h-full relative group hover:border-red-600/60 transition-all duration-500 overflow-hidden cursor-pointer"
            >
              {/* Cursor Radial Spotlight */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(450px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(229,9,20,0.18), transparent 70%)',
                }}
              ></div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col justify-between space-y-6 relative z-10">
                <div className="space-y-3">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-white/40">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-black text-red-500 group-hover:text-red-400 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-white/70 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono text-white/80 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-lg group-hover:border-red-600/30 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="pt-4 border-t border-white/5 mt-6 relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-white/60 hover:text-red-400 transition-colors flex items-center gap-1.5 group/link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      <span>Source Code</span>
                    </a>
                  )}
                  {project.github && project.live && (
                    <span className="text-white/20">&bull;</span>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-red-500 hover:text-red-400 font-bold transition-colors flex items-center gap-1.5 group/link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Live Demo</span>
                      <svg className="w-3 h-3 fill-current group-hover/link:translate-x-0.5 transition-transform" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </a>
                  )}
                </div>

                <span className="w-2 h-2 rounded-full bg-green-500 group-hover:shadow-[0_0_12px_#22c55e] transition-all"></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;