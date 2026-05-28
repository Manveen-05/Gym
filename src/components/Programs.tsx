import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ReactLenis } from 'lenis/react';
import { programs } from '../data';
import { Program } from '../types';
import { Zap, Clock, ShieldCheck, Flame, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProgramsProps {
  onSelectProgram: (programId: string) => void;
}

type StickyCardProps = {
  key?: string;
  i: number;
  program: Program;
  progress: any;
  range: [number, number];
  targetScale: number;
  onSelectProgram: (programId: string) => void;
};

const StickyCard = ({
  i,
  program,
  progress,
  range,
  targetScale,
  onSelectProgram,
}: StickyCardProps) => {
  const container = useRef<HTMLDivElement>(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="sticky top-20 sm:top-24 flex items-center justify-center px-4 w-full min-h-[50vh] sm:min-h-[55vh] md:min-h-[60vh] pb-10"
    >
      <motion.div
        style={{
          scale,
          top: `calc(10px + ${i * 24}px)`,
        }}
        className="
          relative
          flex
          flex-col
          md:flex-row
          origin-top
          overflow-hidden
          rounded-[24px]
          border
          border-white/5
          bg-[#0c0c0e]/95
          shadow-2xl
          backdrop-blur-md
          w-full max-w-[340px]
          sm:max-w-[480px]
          h-[460px]
          sm:h-[480px]
          md:h-[350px] md:max-w-[760px]
          lg:h-[380px] lg:max-w-[920px]
          transition-all duration-350 hover:border-brand-cyan/20
        "
      >
        {/* Left/Top Side: Image Frame */}
        <div className="relative h-[180px] sm:h-[200px] md:h-full md:w-[38%] overflow-hidden flex-shrink-0 bg-[#000]">
          <img
            src={program.image}
            alt={program.name}
            className="w-full h-full object-cover brightness-[0.85] contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-[#0c0c0e]/30 to-[#0c0c0e]/95"></div>
          
          {/* Category Pill */}
          <span className="absolute top-4 left-4 inline-block px-2.5 py-0.5 rounded-full bg-black/85 backdrop-blur-md text-[9px] uppercase font-mono font-bold tracking-wider text-[#78C2C0] border border-brand-cyan/10">
            {program.category}
          </span>

          {/* Calories badge */}
          <span className="absolute bottom-4 left-4 flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-red-950/45 backdrop-blur-md text-[9px] font-mono font-bold text-red-400 border border-red-500/10">
            <Flame className="w-3 h-3 text-red-500 animate-pulse" />
            {program.calories}
          </span>
        </div>

        {/* Right/Bottom Side: Content Details */}
        <div className="flex-grow p-5 sm:p-6 md:p-8 flex flex-col justify-between text-left h-[280px] sm:h-[280px] md:h-full overflow-hidden">
          <div className="space-y-3 sm:space-y-4 overflow-y-auto pr-1">
            
            {/* Meta statistics header row */}
            <div className="flex items-center gap-2.5 text-[9px] font-mono font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-md text-zinc-400">
                <Clock className="w-3 h-3 text-[#78C2C0]/80" />
                {program.duration}
              </span>
              <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-md text-zinc-400">
                <Zap className="w-3 h-3 text-[#78C2C0]/80" />
                {program.level}
              </span>
            </div>

            <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-black text-white uppercase tracking-tight hover:text-[#78C2C0] transition-colors leading-tight">
              {program.name}
            </h3>

            <p className="font-sans text-[11px] sm:text-xs text-zinc-400 leading-relaxed font-normal">
              {program.description}
            </p>

            {/* Dynamic bullet items list */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-white/5">
              {program.features.slice(0, 4).map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-left">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#78C2C0]/80 mt-0.5 flex-shrink-0" />
                  <span className="font-sans text-[10px] sm:text-[11px] text-zinc-300 leading-snug">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

          </div>

          <div className="pt-3 border-t border-white/5 bg-[#0c0c0e]/95 z-10 w-full">
            <button
              onClick={() => onSelectProgram(program.id)}
              className="w-full sm:w-auto inline-flex items-center justify-between gap-6 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-brand-cyan text-white hover:text-brand-black border border-white/5 hover:border-brand-cyan text-xs font-heading font-black tracking-wider uppercase transition-all duration-300 cursor-pointer"
            >
              <span>Enquire Now</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default function Programs({ onSelectProgram }: ProgramsProps) {
  const container = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (!container.current) return;
    
    // Register scroll animations via GSAP context for clean garbage collection
    let ctx = gsap.context(() => {
      // Header and badge entry trigger
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Program cards smooth stagger overlay entry
      gsap.fromTo('.program-card-wrapper',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.program-cards-stack',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <ReactLenis root>
      <section
        id="programs"
        ref={container}
        className="relative bg-brand-black grid-pattern pt-14 pb-20 md:pt-16 md:pb-28"
      >
        {/* Background Gradient Decal */}
        <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-[#78C2C0]/5 blur-[160px] pointer-events-none"></div>

        <div ref={headerRef} className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full mb-10">
          {/* Header Block with high contrast typography */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 text-left">
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-[0.95] uppercase">
                Bespoke Performance <br />
                <span className="text-zinc-600 font-serif italic lowercase font-normal">training</span> programs.
              </h2>
            </div>
            <div className="text-left font-mono text-[9px] text-[#78C2C0] tracking-widest uppercase flex items-center gap-1.5 border border-white/5 bg-[#000]/40 p-2.5 rounded-xl self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-[#78C2C0] animate-pulse"></span>
              <span>SCROLL PROTOCOL ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Scrolling Cards Wrapper */}
        <div className="program-cards-stack relative flex flex-col items-center justify-center w-full">
          {programs.map((program, i) => {
            const targetScale = Math.max(
              0.8,
              1 - (programs.length - i - 1) * 0.05
            );

            return (
              <div key={program.id} className="program-card-wrapper w-full flex items-center justify-center">
                <StickyCard
                  i={i}
                  program={program}
                  progress={scrollYProgress}
                  range={[i * 0.22, 1]}
                  targetScale={targetScale}
                  onSelectProgram={onSelectProgram}
                />
              </div>
            );
          })}
        </div>

      </section>
    </ReactLenis>
  );
}
