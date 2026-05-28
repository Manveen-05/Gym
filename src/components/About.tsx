import React from 'react';
import { Target, Activity, Award } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Target className="w-5 h-5 text-brand-cyan" />,
      title: 'Precision Biomechanics',
      description: 'Zero guesswork. Every lift, posture, and pacing strategy is calibrated to your natural skeleton and muscular insertion lengths.',
    },
    {
      icon: <Activity className="w-5 h-5 text-brand-cyan" />,
      title: 'Metabolic Optimization',
      description: 'We elevate your metabolic baseline, utilizing precise athletic conditioning to burn fat during and up to 36 hours after training.',
    },
    {
      icon: <Award className="w-5 h-5 text-brand-cyan" />,
      title: 'Elite Environment',
      description: 'A gym designed of premium materials. Train in a distraction-free, beautifully curated, and motivational matte-black zone.',
    },
  ];

  return (
    <section id="about" className="py-14 md:py-16 bg-white text-zinc-900 relative overflow-hidden">
      {/* Decorative Glow Decals */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Left Column: Gym Imagery */}
          <div className="lg:col-span-6 relative order-last lg:order-first">
            
            <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] rounded-3xl overflow-hidden border border-zinc-100 shadow-2xl bg-zinc-50">
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800"
                alt="Obsidian Gym Area"
                className="w-full h-full object-cover transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent pointer-events-none"></div>
            </div>

          </div>

          {/* Right Column: High-End Storytelling Content */}
          <div className="lg:col-span-6 space-y-8 text-left">
            
            <div className="space-y-3">
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-zinc-900 tracking-tight leading-[0.95] uppercase">
                Awaken your latent <br />
                <span className="text-zinc-400 font-serif italic lowercase font-normal font-sans">physical</span> intelligence.
              </h2>
            </div>

            <div className="space-y-4 text-zinc-700 font-normal">
              <p className="text-sm sm:text-base font-normal leading-relaxed">
                BodyWoke was founded as a luxury resistance gym for high-performing lives. We rejected the boilerplate, crowded corporate fitness templates to construct an uncompromising playground of biomechanical discipline.
              </p>
              <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-500">
                True fitness is not a mindless calorie burn. It is a calculated sensory awakening. We merge scientific kinetic mapping, recovery science, and custom nutrition pathways to yield lean, resilient, and athletic physics.
              </p>
            </div>

            {/* Values / Value Props */}
            <div className="space-y-6 pt-6 border-t border-zinc-100">
              {values.map((v, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-cyan/5 border border-brand-cyan/25 flex items-center justify-center group-hover:bg-brand-cyan group-hover:text-black transition-all duration-300">
                    {v.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-heading text-sm font-extrabold text-zinc-900 uppercase tracking-wider">
                      {v.title}
                    </h4>
                    <p className="font-sans text-xs text-zinc-500 leading-relaxed max-w-lg font-normal">
                      {v.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
