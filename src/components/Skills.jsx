import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    number: '01',
    title: 'Frontend Technologies',
    desc: 'Crafting responsive, high-performance user interfaces using modern reactive architectures and component libraries.',
    tag: 'UI / CLIENT',
    skills: [
      { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    ],
  },
  {
    number: '02',
    title: 'Backend & APIs',
    desc: 'Architecting enterprise-grade REST APIs, microservices, authentication security, and transactional pipelines.',
    tag: 'SERVER',
    skills: [
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
    ],
  },
  {
    number: '03',
    title: 'Databases & Storage',
    desc: 'Designing optimized relational schemas, indexing strategies, ACID transactions, and NoSQL document stores.',
    tag: 'DATABASE',
    skills: [
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'Oracle SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg' },
    ],
  },
  {
    number: '04',
    title: 'Cloud & DevOps',
    desc: 'Deploying containerized multi-tier applications, configuring automated CI/CD pipelines, and cloud environments.',
    tag: 'INFRASTRUCTURE',
    skills: [
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub' },
      { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-plain.svg' },
    ],
  },
 
  {
    number: '05',
    title: 'Developer Tools & IDEs',
    desc: 'Industry standard developer environments, debugging suites, and repository collaboration tooling.',
    tag: 'TOOLKIT',
    skills: [
      { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Eclipse IDEA', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg' },
    ],
  },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // --- Cinematic Stagger Entrance on Scroll ---
    gsap.fromTo(
      cardRefs.current,
      { y: 50, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // --- Interactive Mouse Hover Spotlight per Card ---
    const cards = cardRefs.current;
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
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#050505] text-white py-20 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 flex flex-col justify-center select-none overflow-hidden"
    >
      {/* Background Ambient Radial Glow Lights */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[170px] pointer-events-none"></div>
      <div className="absolute bottom-10 -right-20 w-[600px] h-[600px] bg-red-900/15 rounded-full blur-[170px] pointer-events-none"></div>

      <div className="relative z-10 w-full space-y-10 md:space-y-12">
        {/* Section Header with Netflix Metadata */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-col items-start space-y-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
              <span className="text-red-500 font-bold">SKILLS</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.95] uppercase">
              TECHNICAL <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-700 drop-shadow-[0_0_35px_rgba(229,9,20,0.5)]">
                SKILLS
              </span>
            </h2>
          </div>
        </div>

        {/* Normal Responsive Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className="p-6 sm:p-8 rounded-3xl bg-[#0e0e0e]/95 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col justify-between relative group hover:border-red-600/60 transition-all duration-500 overflow-hidden"
            >
              {/* Interactive Mouse Hover Radial Glow */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(450px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(229,9,20,0.18), transparent 70%)',
                }}
              ></div>

              {/* Watermark Number */}
              <div className="absolute top-4 right-6 text-white/5 font-mono text-8xl font-black pointer-events-none select-none z-0">
                {category.number}
              </div>

              <div className="space-y-5 relative z-10">
                {/* Header Tag */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-red-500 bg-red-600/10 px-3 py-1 rounded-full border border-red-600/25">
                    {category.tag}
                  </span>
                  <span className="text-xs font-mono text-white/40">
                    [ 0{idx + 1} / 05 ]
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-red-400 transition-colors leading-snug">
                    {category.title}
                  </h3>
                  <p className="text-xs md:text-sm text-white/70 font-light leading-relaxed mt-2">
                    {category.desc}
                  </p>
                </div>

                {/* Tech Stack Logo Badges */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="inline-flex items-center gap-2 text-xs font-mono text-white/90 bg-white/[0.04] border border-white/10 hover:border-red-500/50 px-3 py-1.5 rounded-xl backdrop-blur-md transition-all duration-300 group/pill hover:scale-105"
                    >
                      {skill.name === 'GitHub' ? (
                        <svg
                          aria-label="GitHub"
                          role="img"
                          className="w-4 h-4 fill-current text-white group-hover/pill:scale-110 transition-transform"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          />
                        </svg>
                      ) : (
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className="w-4 h-4 object-contain group-hover/pill:scale-110 transition-transform"
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      )}
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;