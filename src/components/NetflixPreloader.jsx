import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const NetflixPreloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const logoWrapperRef = useRef(null);
  const leftBarRef = useRef(null);
  const rightBarRef = useRef(null);
  const centerBarRef = useRef(null);
  const textRef = useRef(null);
  const subtitleRef = useRef(null);
  const spectrumRef = useRef(null);
  const audioPlayedRef = useRef(false);

  // Synthesize the iconic Netflix "Ta-Dum" cinematic sound using Web Audio API
  const playTaDum = () => {
    if (audioPlayedRef.current) return;
    audioPlayedRef.current = true;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;

      // 1. First Bass Impact ("TA")
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(85, now);
      osc1.frequency.exponentialRampToValueAtTime(30, now + 0.45);

      gain1.gain.setValueAtTime(0.8, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.55);

      // 2. Heavy Sub-Bass Hit ("DUM")
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(105, now + 0.16);
      osc2.frequency.exponentialRampToValueAtTime(26, now + 1.8);

      gain2.gain.setValueAtTime(0.001, now);
      gain2.gain.setValueAtTime(0.9, now + 0.16);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.16);
      osc2.stop(now + 2.3);

      // 3. Cinematic Orchestral Shimmer Chords
      const chords = [220, 277.18, 329.63, 440, 554.37];
      chords.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + 0.18 + idx * 0.02);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, now + 0.18);
        filter.frequency.exponentialRampToValueAtTime(200, now + 2.4);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.setValueAtTime(0.06, now + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + 0.18);
        osc.stop(now + 2.6);
      });
    } catch {
      // Graceful silent fallback if Web Audio is restricted
    }
  };

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Attempt audio on first render or user gesture
    playTaDum();

    const handleUserGesture = () => playTaDum();
    window.addEventListener('click', handleUserGesture, { once: true });
    window.addEventListener('keydown', handleUserGesture, { once: true });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onCompleteRef.current) onCompleteRef.current();
        },
      });

      // 1. Initial State Setup
      gsap.set(containerRef.current, { autoAlpha: 1 });
      gsap.set(glowRef.current, { scale: 0.2, opacity: 0 });
      gsap.set(leftBarRef.current, {
        scaleY: 0,
        transformOrigin: '0% 0%',
        opacity: 0,
      });
      gsap.set(rightBarRef.current, {
        scaleY: 0,
        transformOrigin: '84px 0px',
        opacity: 0,
      });
      gsap.set(centerBarRef.current, {
        scaleY: 0,
        transformOrigin: '0% 0%',
        opacity: 0,
      });
      gsap.set([textRef.current, subtitleRef.current], {
        opacity: 0,
        y: 20,
        letterSpacing: '0.15em',
      });
      gsap.set(spectrumRef.current, { opacity: 0, scaleX: 0.1, scaleY: 0.1 });

      // 2. Cinematic Ribbon Animation Sequence
      tl.to(glowRef.current, {
        scale: 1.8,
        opacity: 0.7,
        duration: 0.8,
        ease: 'power2.out',
      })
        // Left ribbon drops
        .to(
          leftBarRef.current,
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.inOut',
          },
          '-=0.4'
        )
        // Right ribbon drops
        .to(
          rightBarRef.current,
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.inOut',
          },
          '-=0.3'
        )
        // Center diagonal ribbon strikes through with heavy shadow & glow (TA-DUM moment!)
        .to(
          centerBarRef.current,
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'power4.out',
          },
          '-=0.2'
        )
        // Glow flares up intensely
        .to(
          glowRef.current,
          {
            scale: 2.5,
            opacity: 1,
            duration: 0.3,
            ease: 'power2.in',
          },
          '-=0.3'
        )
        // Text reveals with cinematic tracking expansion
        .to(
          textRef.current,
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.4em',
            duration: 0.6,
            ease: 'power3.out',
          },
          '-=0.2'
        )
        .to(
          subtitleRef.current,
          {
            opacity: 0.85,
            y: 0,
            letterSpacing: '0.3em',
            duration: 0.5,
            ease: 'power3.out',
          },
          '-=0.4'
        )
        // 3. Iconic Netflix Light Spectrum Explosion (Shockwave Burst)
        .to(
          spectrumRef.current,
          {
            opacity: 1,
            scaleX: 1,
            scaleY: 1.5,
            duration: 0.35,
            ease: 'power2.in',
          },
          '+=0.2'
        )
        // 4. Zoom burst through the camera into the portfolio
        .to(logoWrapperRef.current, {
          scale: 4,
          opacity: 0,
          filter: 'blur(20px)',
          duration: 0.6,
          ease: 'power4.in',
        })
        .to(
          spectrumRef.current,
          {
            scaleX: 8,
            scaleY: 20,
            opacity: 0,
            duration: 0.6,
            ease: 'power4.in',
          },
          '-=0.6'
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.inOut',
          },
          '-=0.3'
        );
    }, containerRef);

    return () => {
      window.removeEventListener('click', handleUserGesture);
      window.removeEventListener('keydown', handleUserGesture);
      ctx.revert();
    };
  }, []);

  const handleSkip = () => {
    if (onComplete) onComplete();
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[99999] bg-[#000000] flex flex-col items-center justify-center select-none overflow-hidden"
    >
      {/* Background Deep Red Ambient Radial Bloom */}
      <div
        ref={glowRef}
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none blur-[120px] transition-transform opacity-0"
        style={{
          background:
            'radial-gradient(circle, rgba(229,9,20,0.85) 0%, rgba(184,29,35,0.4) 40%, transparent 70%)',
        }}
      ></div>

      {/* Light Spectrum Ribbons Shockwave Layer (Netflix Lens Flare Colors) */}
      <div
        ref={spectrumRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0"
      >
        <div className="w-full h-32 bg-gradient-to-r from-transparent via-red-600 via-rose-500 via-purple-600 via-amber-400 to-transparent blur-2xl transform-gpu"></div>
      </div>

      {/* Main Netflix Iconic 'N' Logo & Typography Showcase */}
      <div ref={logoWrapperRef} className="relative z-20 flex flex-col items-center">
        {/* The Authentic 3-Ribbon Netflix 'N' SVG */}
        <svg
          viewBox="0 0 120 180"
          className="w-28 h-44 md:w-36 md:h-56 mb-8 filter drop-shadow-[0_0_35px_rgba(229,9,20,0.9)] overflow-visible"
        >
          <defs>
            <linearGradient id="netflixGradLeft" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e50914" />
              <stop offset="60%" stopColor="#b81d23" />
              <stop offset="100%" stopColor="#800d12" />
            </linearGradient>
            <linearGradient id="netflixGradRight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e50914" />
              <stop offset="60%" stopColor="#b81d23" />
              <stop offset="100%" stopColor="#800d12" />
            </linearGradient>
            <linearGradient id="netflixGradCenter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff2a38" />
              <stop offset="40%" stopColor="#e50914" />
              <stop offset="100%" stopColor="#9e0c13" />
            </linearGradient>
            <filter id="centerRibbonShadow" x="-50%" y="-20%" width="200%" height="140%">
              <feDropShadow dx="-8" dy="0" stdDeviation="6" floodColor="#000000" floodOpacity="0.95" />
            </filter>
          </defs>

          {/* Left Vertical Ribbon */}
          <path
            ref={leftBarRef}
            d="M 0,0 L 36,0 L 36,180 L 0,180 Z"
            fill="url(#netflixGradLeft)"
            className="opacity-0"
          />

          {/* Right Vertical Ribbon */}
          <path
            ref={rightBarRef}
            d="M 84,0 L 120,0 L 120,180 L 84,180 Z"
            fill="url(#netflixGradRight)"
            className="opacity-0"
          />

          {/* Center Diagonal Slash Ribbon */}
          <path
            ref={centerBarRef}
            d="M 0,0 L 36,0 L 120,180 L 84,180 Z"
            fill="url(#netflixGradCenter)"
            filter="url(#centerRibbonShadow)"
            className="opacity-0"
          />
        </svg>

        {/* Developer Name in Netflix Cinematic Title Style */}
        <h1
          ref={textRef}
          className="text-2xl sm:text-3xl md:text-5xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-white drop-shadow-[0_4px_25px_rgba(229,9,20,0.8)] tracking-[0.25em] sm:tracking-[0.4em] opacity-0"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          NAVEEN
        </h1>

        {/* Subtitle Badge */}
        <div
          ref={subtitleRef}
          className="flex items-center gap-2 mt-3 text-[9px] sm:text-[11px] md:text-xs font-mono uppercase tracking-[0.2em] sm:tracking-[0.3em] text-red-500 font-bold px-2 text-center opacity-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
          <span>WELCOME TO MY PORTFOLIO</span>
        </div>
      </div>
    </div>
  );
};

export default NetflixPreloader;