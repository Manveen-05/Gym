import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Flame, Trophy, ArrowRight, ShieldCheck } from 'lucide-react';

interface MembershipProps {
  onSelectMembership: (planName: string) => void;
}

export default function Membership({ onSelectMembership }: MembershipProps) {
  const plans = [
    {
      id: 'plan-1mo',
      name: '1 Month Kickstart',
      price: '₹2,500',
      period: 'Single Month',
      icon: Dumbbell,
      description: 'Pragmatic, immediate floor entry. Ideal for high performance individual testing.',
      badge: 'FLEXIBLE TERM',
      highlight: false,
      accentGlow: 'hover:shadow-[0_0_30px_rgba(120,194,192,0.15)]',
      features: [
        'Unlimited access to elite biometric strength floor',
        'Intelligent layout matching progressive weight lifts',
        'Initial physical health & posture screening',
        'Locker rooms with steam suite facilities',
      ]
    },
    {
      id: 'plan-6mo',
      name: '6 Months Performance',
      price: '₹7,500',
      period: 'Billed Bi-annually',
      icon: Flame,
      description: 'Our most sought-after protocol. Perfect metabolic shaping & strength development.',
      badge: 'CHAMPIONS CHOICE',
      highlight: true,
      accentGlow: 'hover:shadow-[0_0_35px_rgba(120,194,192,0.3)]',
      features: [
        'EVERYTHING inside 1 Month Kickstart',
        '2 Free expert biomechanical reviews per month',
        'Full premium access to Zumba, Aerobics, and Yoga',
        'Lactate endurance cardio conditioning flows',
        'Complimentary cold-shake recovery credits',
      ]
    },
    {
      id: 'plan-12mo',
      name: '12 Months Legendary',
      price: '₹12,000',
      period: 'Billed Annually',
      icon: Trophy,
      description: 'Uncompromising ultimate dedication. Full lifecycle biometric training experience.',
      badge: 'ELITE STATUS',
      highlight: false,
      accentGlow: 'hover:shadow-[0_0_30px_rgba(120,194,192,0.15)]',
      features: [
        'EVERYTHING inside 6 Months Performance',
        'Private locker with premium laundry service options',
        'Complimentary private sauna & cold immersion plunge',
        '24/7 Dedicated coach hotline & progress review',
        'Special guest lounge and event entries',
      ]
    }
  ];

  return (
    <section id="memberships" className="relative py-10 md:py-12 bg-[#050505] overflow-hidden grid-pattern w-full">
      
      {/* Background large glowing transparent PRICING text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none overflow-hidden">
        <h1 className="font-heading font-extrabold tracking-[0.12em] text-[18vw] text-white uppercase text-center mt-3 select-none leading-none">
          PRICING
        </h1>
      </div>

      {/* Cinematic Performance Red Glow Accents */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-[#78C2C0]/5 rounded-full blur-[150px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-[#78C2C0]/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Horizontal laser guide line */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-[#78C2C0]/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Header Block with high-contrast typography */}
        <div className="text-center md:text-left mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[#78C2C0] font-mono text-[9px] uppercase font-bold tracking-widest bg-[#78C2C0]/5 px-2 py-0.5 rounded">
                <Flame className="w-3 h-3 animate-pulse" />
                DETERMINE YOUR LIFECYCLE
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight leading-[0.95] uppercase">
                PERFORMANCE <br />
                <span className="text-zinc-500 font-serif italic lowercase font-normal">subscription</span> models
              </h2>
              <p className="font-sans text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed font-normal">
                Unlock top-tier biometric conditioning space. Choose a pricing protocol tailored to your target strength objective.
              </p>
            </div>
            
            <div className="hidden md:block">
              <div className="flex items-center gap-2 font-mono text-[8px] text-zinc-500 uppercase tracking-widest border border-white/5 bg-white/[0.02] px-3 py-1.5 rounded-lg">
                <span>SECURE PAYMENTS ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch pt-2">
          {plans.map((plan) => {
            const isHighlight = plan.highlight;
            const IconComponent = plan.icon;
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                whileHover={{ 
                  y: -5,
                  scale: 1.01,
                }}
                className={`relative flex flex-col justify-between rounded-xl overflow-hidden transition-all duration-300 backdrop-blur-md ${plan.accentGlow} ${
                  isHighlight 
                    ? 'bg-gradient-to-b from-white/[0.04] to-black border border-[#78C2C0] shadow-[0_0_25px_rgba(120,194,192,0.15)] lg:scale-[1.01] z-10'
                    : 'bg-white/[0.02] border border-white/5 hover:border-[#78C2C0]/30 hover:bg-white/[0.04]'
                }`}
              >
                
                {/* Visual Accent Glow Header Inside Card */}
                <div className={`absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#78C2C0]/20 to-transparent`} />

                {/* Card Header section */}
                <div className="p-4 sm:p-5 text-left border-b border-white/5 space-y-2.5">
                  
                  {/* Badge + Icon Row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      isHighlight ? 'bg-[#78C2C0]/15 text-[#78C2C0]' : 'bg-white/5 text-zinc-400'
                    }`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    
                    {plan.badge && (
                      <span className={`px-2 py-0.5 rounded text-[7.5px] font-mono font-black tracking-widest uppercase ${
                        isHighlight 
                          ? 'bg-[#78C2C0] text-black shadow-[0_0_6px_#78C2C0]' 
                          : 'bg-white/5 text-[#78C2C0] border border-[#78C2C0]/15'
                      }`}>
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  {/* Title and Pricing */}
                  <div className="space-y-1.5 pt-1">
                    <h4 className="font-heading text-base font-black text-white uppercase tracking-tight">
                      {plan.name}
                    </h4>
                    
                    <div className="flex items-baseline gap-1">
                      <span className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                        {plan.price}
                      </span>
                      <span className="font-sans text-[9px] text-zinc-400 uppercase tracking-widest font-bold">
                        / {plan.period}
                      </span>
                    </div>

                    <p className="font-sans text-[11px] text-zinc-400 leading-normal font-normal">
                      {plan.description}
                    </p>
                  </div>
                </div>

                {/* Included core rules */}
                <div className="p-4 sm:p-5 text-left space-y-2 flex-grow">
                  <span className="text-[8px] font-mono tracking-widest font-bold uppercase text-zinc-500 block">
                    INCLUDED SERVICES
                  </span>

                  <ul className="space-y-1.5">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-left">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#78C2C0] flex-shrink-0 mt-0.5" />
                        <span className="font-sans text-[10.5px] sm:text-[11px] text-zinc-300 leading-tight">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button Action */}
                <div className="p-4 sm:p-5 pt-0 mt-auto">
                  <button
                    onClick={() => onSelectMembership(plan.name)}
                    className={`w-full py-2.5 rounded-lg font-heading text-[10px] uppercase font-extrabold tracking-widest flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300 ${
                      isHighlight
                        ? 'bg-[#78C2C0] text-black font-black hover:bg-white hover:shadow-[0_0_15px_#78C2C0]'
                        : 'bg-zinc-900 text-white hover:bg-[#78C2C0] hover:text-black hover:shadow-[0_0_10px_#78C2C0]'
                    } border border-white/5 hover:border-[#78C2C0]`}
                  >
                    <span>Choose Program</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Security Assurance */}
        <div className="mt-12 text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[9px] text-zinc-500 uppercase tracking-widest border border-white/5 bg-black/60 px-4 py-2.5 rounded-full select-none">
            <ShieldCheck className="w-3.5 h-3.5 text-[#78C2C0]" />
            All pricing structures include complete taxes • Free monthly calendar pauses allowed • Uncompromised security
          </p>
        </div>

      </div>
    </section>
  );
}
