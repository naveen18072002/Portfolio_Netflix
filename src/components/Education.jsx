import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // --- Cinematic Stagger Entrance on Scroll ---
    gsap.fromTo(
      cardsRef.current,
      { y: 50, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // --- Mouse Hover Spotlight per Card ---
    const cards = cardsRef.current;
    const handleMouseMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    };

    cards.forEach((card) => {
      if (!card) return;
      const listener = (e) => handleMouseMove(e, card);
      card.addEventListener('mousemove', listener);
      return () => card.removeEventListener('mousemove', listener);
    });
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const educationList = [
    {
      degree: 'Bachelor of Engineering in Electronics and Communication Engineering',
      institution: 'Government College of Engineering, Tirunelveli',
      duration: '2021 - 2025',
      percentage: 'CGPA - 7.37',
      status: 'Graduated',
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'Vallalar Matriculation Higher Secondary School',
      duration: '2019 - 2021',
      percentage: 'Percentage - 91.8%',
      status: 'Completed',
    },
    {
      degree: 'Secondary Education',
      institution: 'Kannan Matriculation High School',
      duration: '2009 - 2019',
      percentage: 'Percentage - 90.6%',
      status: 'Completed',
    },
  ];

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#050505] text-white py-20 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 flex flex-col justify-center select-none overflow-hidden"
    >
      {/* Background Ambient Radial Lights */}
      <div className="absolute top-1/3 -left-20 w-[550px] h-[550px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 -right-20 w-[550px] h-[550px] bg-red-900/15 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="relative z-10 w-full space-y-10 md:space-y-12">
        {/* Section Header with Netflix Metadata & Large Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-col items-start space-y-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
              <span className="text-red-500 font-bold">EDUCATION</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.95] uppercase">
              ACADEMIC <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-700 drop-shadow-[0_0_35px_rgba(229,9,20,0.5)]">
                QUALIFICATIONS
              </span>
            </h2>
          </div>
        </div>

        {/* Academic Degree Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
          {educationList.map((edu, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className="p-6 sm:p-8 bg-[#0e0e0e]/95 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl flex flex-col justify-between relative group hover:border-red-600/60 transition-all duration-500 overflow-hidden"
            >
              {/* Interactive Mouse Hover Radial Glow */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(229,9,20,0.18), transparent 70%)',
                }}
              ></div>

              <div className="absolute top-4 right-6 text-white/5 font-mono text-7xl font-black pointer-events-none select-none">
                0{idx + 1}
              </div>

              <div className="space-y-4 relative z-10">
                <div>
                  <h3 className="text-lg md:text-xl font-black text-white group-hover:text-red-400 transition-colors leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-red-500 font-mono font-medium mt-2">
                    {edu.institution}
                  </p>
                  <div className="flex items-center justify-between text-xs text-white/60 font-mono mt-1 pt-2 border-t border-white/5">
                    <span>{edu.percentage}</span>
                    <span className="text-white/90 font-bold">{edu.duration}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 mt-6 relative z-10 flex items-center justify-between text-xs font-mono text-white/50">
                <span>STATUS</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-950/60 border border-green-500/40 text-green-400 font-bold text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                  {edu.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
