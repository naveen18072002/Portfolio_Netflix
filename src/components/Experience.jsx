import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    number: "01",
    role: "Fullstack Developer Trainee",
    company: "Vsolve Tech Global Solutions, Chennai ",
    period: "April - July 2026",
    location: "Chennai",
    status: "COMPLETED",
    tag: "EXPERIENCE",
    gradient: "from-[#1c0809] via-[#121212] to-[#0a0a0a]",
    deliverables: [
      "Resolved bugs and optimized functionality in an ERP management portal, improving system stability and user experience.",
      "Designed and developed a full-stack HRMS portal using modern web technologies, focusing on responsive UI and efficient backend integration.",
    ],
    skills: ["Spring Boot","Angular","MySQL"],
  },
  {
    number: "02",
    role: "Fullstack Web Developer Intern",
    company: "Qspiders, Chennai",
    period: "June - December 2026",
    status: "COMPLETED",
    tag: "INTERNSHIP",
    gradient: "from-[#190608] via-[#101010] to-[#080808]",
    deliverables: [
      "Learned and applied full-stack development skills, including front-end and back-end technologies, to build web applications.",
      "Gained practical experience in software development lifecycle, enhancing problem-solving abilities and technical proficiency in a professional environment.",
    ],
    skills: ["React", "Spring Boot", "Oracle SQL"],
  },
  {
    number: "03",
    role: "Embedded Systems & Artificial Intelligence Intern",
    company: "NSIC Technical Service Centre, Chennai",
    period: "August - 2024",
    status: "COMPLETED",
    tag: "INTERNSHIP",
    gradient: "from-[#20090b] via-[#111111] to-[#090909]",
    deliverables: [
      "Worked with ESP32 microcontrollers to develop a smart monitoring system for industrial applications, focusing on real-time data acquisition and wireless communication.",
      "Gained hands-on experience in embedded systems programming, sensor integration, and IoT protocols, contributing to the development of efficient and reliable solutions for industrial automation.",
    ],
    skills: ["ESP32", "Arduino IDE", "IoT Protocols", "Sensor Integration"],
  },
];

const Experience = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const cards = cardRefs.current;
    if (!cards.length) return;

    cards.forEach((card, index) => {
      if (index === cards.length - 1) return; // Keep top-most card fully visible

      gsap.to(card, {
        scale: 0.94 - index * 0.02,
        y: -18 - index * 10,
        filter: "blur(5px)",
        opacity: 0.45,
        scrollTrigger: {
          trigger: card,
          start: `top ${90 + index * 20}px`,
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Magnetic mouse highlight per card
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

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full h-auto bg-[#050505] text-white py-20 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 select-none overflow-hidden"
    >
      {/* Cinematic Red Ambient Glow Spots */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 -right-20 w-[600px] h-[600px] bg-red-900/15 rounded-full blur-[170px] pointer-events-none"></div>

      <div className="relative z-10 w-full h-auto space-y-8 md:space-y-10">
        {/* Section Header with Netflix Metadata & Large Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-col items-start space-y-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
              <span className="text-red-500 font-bold">EXPERIENCE</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.95] uppercase">
              MY <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-700 drop-shadow-[0_0_35px_rgba(229,9,20,0.5)]">
                EXPERIENCE & INTERNSHIPS
              </span>
            </h2>
          </div>
        </div>

        {/* Dynamic Content-Sized Stacking Experience Deck */}
        <div className="relative flex flex-col gap-6 w-full h-auto">
          {experienceData.map((item, index) => (
            <div
              key={index}
              ref={addToRefs}
              className={`sticky w-full h-auto p-5 sm:p-6 md:p-8 rounded-3xl bg-gradient-to-br ${item.gradient} backdrop-blur-2xl border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between transform-gpu transition-all overflow-hidden group hover:border-red-600/60`}
              style={{
                zIndex: index + 1,
                top: `${75 + index * 14}px`,
              }}
            >
              {/* Dynamic Mouse Spotlight Highlight */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                style={{
                  background:
                    'radial-gradient(550px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(229,9,20,0.2), transparent 70%)',
                }}
              ></div>

              {/* Crimson Accent Stripe */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent z-10"></div>

              {/* Watermark Number */}
              <div className="absolute top-4 right-4 sm:right-8 text-white/5 font-mono text-7xl sm:text-8xl md:text-9xl font-black pointer-events-none select-none z-0">
                {item.number}
              </div>

              {/* Card Header Top */}
              <div className="flex flex-wrap items-center justify-between gap-4 w-full mb-4 relative z-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-red-500 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30">
                    {item.tag}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-950/60 border border-green-500/40 text-green-400 font-mono font-bold text-[11px] tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                  {item.status}
                </span>
              </div>

              {/* Card Main Body Grid (Auto-Hugs Content) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative z-10 my-1">
                {/* Left Role & Company (Span 5) */}
                <div className="lg:col-span-5 space-y-2">
                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-snug group-hover:text-red-400 transition-colors duration-300">
                    {item.role}
                  </h3>
                  <p className="text-base md:text-lg text-red-500 font-mono font-semibold">
                    {item.company}
                  </p>
                  <p className="text-xs font-mono text-white/60">
                    {item.period}
                  </p>
                </div>

                {/* Right Key Deliverables & Impact (Span 7) */}
                <div className="lg:col-span-7 space-y-4 bg-black/40 border border-white/5 rounded-2xl p-5 md:p-6 backdrop-blur-xl">
                  <ul className="space-y-2.5">
                    {item.deliverables.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-xs md:text-sm text-white/80 font-light leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0 shadow-[0_0_8px_#ef4444]"></span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 items-center pt-2 border-t border-white/5">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest mr-1">
                      TECH:
                    </span>
                    {item.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 text-[11px] font-mono text-white/80 hover:text-white hover:border-red-500/40 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>  
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;