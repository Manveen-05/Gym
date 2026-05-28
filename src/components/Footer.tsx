import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Instagram, ArrowUp, Activity, ShieldCheck, Flame } from 'lucide-react';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export default function Footer({ onNavigate }: FooterProps = {}) {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLDivElement>(null);
  const backToTopRef = useRef<HTMLButtonElement>(null);

  // Scroll to absolute top
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    // Elegant minimal GSAP mouse movement response for magnetic back-to-top effect
    const btn = backToTopRef.current;
    if (!btn) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * 0.45,
        y: y * 0.45,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    const onMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    };

    btn.addEventListener('mousemove', onMouseMove);
    btn.addEventListener('mouseleave', onMouseLeave);

    return () => {
      btn.removeEventListener('mousemove', onMouseMove);
      btn.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <footer 
      ref={footerRef}
      className="relative bg-black border-t border-brand-cyan/10 pt-16 pb-8 overflow-hidden grid-pattern w-full text-left"
    >
      
      {/* Giant faded background watermark text "FITNESS" */}
      <div className="absolute inset-x-0 bottom-[-40px] flex items-center justify-center opacity-[0.035] select-none pointer-events-none overflow-hidden z-0">
        <h2 className="font-heading font-black tracking-[0.08em] text-[24vw] text-white uppercase text-center leading-none">
          FITNESS
        </h2>
      </div>

      {/* Aurora Radial Base Red Glows */}
      <div className="absolute bottom-0 left-1/3 -translate-x-1/2 w-96 h-96 bg-[#78C2C0]/5 rounded-full blur-[130px] pointer-events-none z-0"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-[#78C2C0]/4 rounded-full blur-[150px] pointer-events-none z-0"></div>

      {/* Custom Infinite Marquee Text Bar (Using pure CSS for lightweight performance) */}
      <div className="w-full border-y border-white/5 py-4 bg-white/[0.01] backdrop-blur-sm overflow-hidden relative z-10 mb-14">
        <div className="flex whitespace-nowrap animate-[marquee_25s_linear_infinite] gap-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 font-heading text-xs uppercase tracking-[0.2em] font-black text-white/40">
              <span className="text-[#78C2C0]">BUILT FOR CHAMPIONS</span>
              <span>•</span>
              <span>BREAK YOUR LIMITS</span>
              <span>•</span>
              <span className="text-zinc-500 font-serif italic lowercase font-normal">absolute conditioning</span>
              <span>•</span>
              <span className="text-[#78C2C0]">DEEP RESISTANCE CORE</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full space-y-12">
        
        {/* Responsive Grid Structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Column 1: Brand & Badge Info */}
          <div className="md:col-span-5 space-y-4">
            
            {/* Built for Champions Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#78C2C0]/5 border border-[#78C2C0]/15 text-[8px] font-mono tracking-widest text-[#78C2C0] uppercase">
              <Flame className="w-3 h-3 text-[#78C2C0] animate-pulse" />
              BUILDING CHAMPION LIFECYCLES
            </div>

            <div className="flex items-baseline gap-0.5 select-none text-2xl">
              <span className="font-heading font-extrabold tracking-tight text-[#78C2C0]">Body</span>
              <span className="font-serif font-black tracking-tighter text-white italic">Woke</span>
            </div>

            <p className="font-sans text-xs text-zinc-400 font-normal leading-relaxed max-w-sm">
              BodyWoke represents the absolute frontier of biometric resistance training. Empower your metabolic baseline, strengthen compound joint stability, and experience high-density muscle formulation.
            </p>

            <div className="flex items-center gap-2.5 text-[9px] font-mono text-zinc-500">
              <Activity className="w-3.5 h-3.5 text-[#78C2C0]" />
              <span>ESTABLISHED PROTOCOLS ACTIVE • NATIONAL CORE</span>
            </div>
          </div>

          {/* Column 2: Quick Links via custom glassmorphism bills */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-heading text-[10px] font-black uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Facility Map
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => { e.preventDefault(); onNavigate?.('#about'); }} 
                  className="text-zinc-400 hover:text-[#78C2C0] transition-colors flex items-center gap-1.5"
                >
                  <span className="text-[#78C2C0]/40">//</span> Our Story
                </a>
              </li>
              <li>
                <a 
                  href="#programs" 
                  onClick={(e) => { e.preventDefault(); onNavigate?.('#programs'); }} 
                  className="text-zinc-400 hover:text-[#78C2C0] transition-colors flex items-center gap-1.5"
                >
                  <span className="text-[#78C2C0]/40">//</span> Services Code
                </a>
              </li>
              <li>
                <a 
                  href="#trainers" 
                  onClick={(e) => { e.preventDefault(); onNavigate?.('#trainers'); }} 
                  className="text-zinc-400 hover:text-[#78C2C0] transition-colors flex items-center gap-1.5"
                >
                  <span className="text-[#78C2C0]/40">//</span> Master Coaches
                </a>
              </li>
              <li>
                <a 
                  href="#memberships" 
                  onClick={(e) => { e.preventDefault(); onNavigate?.('#memberships'); }} 
                  className="text-zinc-400 hover:text-[#78C2C0] transition-colors flex items-center gap-1.5"
                >
                  <span className="text-[#78C2C0]/40">//</span> Premium Plans
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Social & Back-to-Top Area */}
          <div className="md:col-span-4 space-y-6 flex flex-col justify-between h-full">
            
            <div className="space-y-3">
              <h5 className="font-heading text-[10px] font-black uppercase tracking-widest text-white flex items-center gap-1.5 pb-2 border-b border-white/5">
                <Instagram className="w-3.5 h-3.5 text-[#78C2C0]" />
                Instagram Connection
              </h5>
              
              <p className="font-sans text-xs text-zinc-400 leading-relaxed font-normal">
                Observe live biometric results, compound kettlebell adjustments, and high-energy conditioning stories.
              </p>

              <div className="pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 hover:border-[#78C2C0]/50 text-white hover:text-[#78C2C0] text-xs font-heading font-black tracking-wider uppercase transition-all duration-300"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  Follow @BodyWoke
                </a>
              </div>
            </div>

            {/* Magnetic Back-To-Top Button Positioning */}
            <div className="flex items-center justify-end md:justify-start pt-4">
              <button
                ref={backToTopRef}
                onClick={handleScrollToTop}
                type="button"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:border-[#78C2C0] hover:text-[#78C2C0] flex items-center justify-center transition-colors cursor-pointer text-zinc-400 backdrop-blur-md relative group shadow-[0_0_15px_rgba(0,0,0,0.5)] outline-none"
                aria-label="Back to top"
              >
                <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

        {/* Lower row meta rights & cyber notes */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[9px] text-zinc-600">
          <p>© {currentYear} BODYWOKE CORP. METALLIC HYGIENE VERIFIED.</p>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-[#78C2C0]" /> SECURE ENCRYPTED LAYERS
            </span>
          </div>
        </div>

      </div>

      {/* Marquee animation classes declared inline in style element if needed, though Tailwind v4 handles animations natively or we can add it */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

    </footer>
  );
}
