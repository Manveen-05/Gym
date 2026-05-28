import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Trophy, Zap, ShieldCheck, Flame } from 'lucide-react';

interface HeroProps {
  onJoinClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onJoinClick, onExploreClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant high-end GSAP text and element entrance transitions
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });
      
      tl.fromTo(badgeRef.current, 
        { opacity: 0, y: 15 }, 
        { opacity: 1, y: 0, delay: 0.2 }
      );
      
      tl.fromTo(headlineRef.current?.querySelectorAll('.char-line'),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, stagger: 0.15 },
        '-=0.8'
      );
      
      tl.fromTo(subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.0 },
        '-=0.8'
      );
      
      tl.fromTo(ctaRef.current?.querySelectorAll('button'),
        { opacity: 0, scale: 0.9, y: 15 },
        { opacity: 1, scale: 1, y: 0, stagger: 0.15, duration: 0.8 },
        '-=0.6'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden md:py-28 grid-pattern bg-black"
    >
      {/* Cinematic Red Radial Glow Accents */}
      <div className="absolute top-1/4 left-1/12 w-80 h-80 md:w-[500px] md:h-[500px] rounded-full bg-[#78C2C0]/10 blur-[130px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/5 right-1/10 w-96 h-96 md:w-[600px] md:h-[600px] rounded-full bg-[#78C2C0]/5 blur-[165px] pointer-events-none"></div>

      {/* Aurora Laser Gradient Lighting Effect */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-[#78C2C0]/5 to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(112,194,192,0.04),transparent_50%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column content details */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            
            {/* Top Built For Champions Badge */}
            <div ref={badgeRef} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono tracking-widest text-[#78C2C0] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#78C2C0] animate-pulse"></span>
              BUILT FOR CHAMPIONS
            </div>

            {/* Giant Bold Headline */}
            <h1 ref={headlineRef} className="font-heading font-black text-4xl sm:text-6xl xl:text-7xl text-white tracking-tighter leading-[0.9] uppercase">
              <div className="char-line overflow-hidden inline-block w-full">
                UNLOCK YOUR
              </div>
              <div className="char-line overflow-hidden inline-block w-full text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-400 to-zinc-650">
                STRONGEST
              </div>
              <div className="char-line overflow-hidden inline-block w-full text-transparent bg-clip-text bg-gradient-to-r from-[#78C2C0] via-[#A8ECEB] to-white">
                VERSION
              </div>
            </h1>

            {/* Premium Subtitle */}
            <div className="space-y-3 max-w-xl">
              <p ref={subtitleRef} className="font-sans text-brand-silver/90 text-sm sm:text-base leading-relaxed font-normal">
                Elite fitness experience designed for transformation, strength, and performance. Awaken your peak physical capabilities with biomechanical feedback and uncompromising guidance.
              </p>
            </div>

            {/* Call to Actions (CTA) */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={onJoinClick}
                className="group relative flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#78C2C0] hover:bg-white text-black text-xs font-heading font-black tracking-widest uppercase transition-all duration-300 shadow-[0_4px_25px_rgba(112,194,192,0.4)] hover:shadow-[0_4px_35px_rgba(112,194,192,0.7)] cursor-pointer"
              >
                Join Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={onExploreClick}
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-[#78C2C0] text-white hover:text-black hover:shadow-[0_4px_20px_rgba(112,194,192,0.3)] border border-white/10 hover:border-[#78C2C0] text-xs font-heading font-black tracking-widest uppercase transition-all duration-300 cursor-pointer"
              >
                Explore Plans
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 border-t border-white/5 flex flex-wrap items-center gap-6 sm:gap-10 text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-[#78C2C0]/80" />
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider">Top-Tier Club 2026</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#78C2C0]/80" />
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider">High Density Biometrics</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#78C2C0]/80" />
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider">Expert Coaches</span>
              </div>
            </div>

          </div>

          {/* Right Column Cinematic Athlete Render Frame */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-8 lg:pt-0">
            
            {/* Soft Red Accent Glow */}
            <div className="absolute -inset-4 bg-[#78C2C0]/15 blur-2xl opacity-50 rounded-3xl pointer-events-none"></div>

            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.95)] border border-white/5 bg-[#0D0D0D] group">
              
              {/* Image with Unsplash Stock */}
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
                alt="Pro Gym Athleisure"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 brightness-75 contrast-105"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35 pointer-events-none"></div>
              
              {/* Dynamic Realtime Stat overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl glass-card border border-white/10 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-[9px] uppercase font-heading font-bold tracking-widest text-[#78C2C0]">
                    HEART RATE TARGET
                  </p>
                  <p className="text-white text-base font-heading font-black tracking-tight leading-none uppercase">
                    Conditioning Peak
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="font-mono text-[9px] text-zinc-400">ZONE</span>
                    <p className="font-mono text-base font-bold text-[#78C2C0] leading-none flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-[#78C2C0]" /> 5 (MAX)
                    </p>
                  </div>
                </div>
              </div>

              {/* Laser framing design accents */}
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#78C2C0]/15 pointer-events-none"></div>
              <div className="absolute inset-y-0 left-1/3 w-[1px] bg-[#78C2C0]/10 pointer-events-none"></div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
