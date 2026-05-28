import React from 'react';
import { trainers } from '../data';
import { Instagram, Twitter, Linkedin, Trophy, ArrowUpRight } from 'lucide-react';

interface TrainersProps {
  onTrainerSelect: (trainerId: string) => void;
}

export default function Trainers({ onTrainerSelect }: TrainersProps) {
  return (
    <section id="trainers" className="py-10 md:py-12 bg-white text-zinc-900 relative overflow-hidden">
      
      {/* Dynamic Background Circle Deco */}
      <div className="absolute bottom-1/4 left-1/10 w-96 h-96 rounded-full bg-brand-cyan/5 blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full font-sans">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-8 text-left">
          <h2 className="font-heading font-black text-2xl sm:text-4xl text-zinc-900 tracking-tight leading-[0.95] uppercase">
            Elite Human Performance <br />
            <span className="text-zinc-400 font-serif italic lowercase font-normal">coaches</span>.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed mt-2.5 max-w-xl">
            Our coaches are state-licensed biomechanical therapists, former national contenders, and weightlifting record holders dedicated to maximizing your power integrity.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="group relative rounded-2xl bg-zinc-50/50 border border-zinc-200/90 hover:border-[#78C2C0]/60 hover:shadow-xl hover:bg-white transition-all duration-300 flex flex-col justify-between p-4 sm:p-5"
              id={`trainer-${trainer.id}`}
            >
              <div className="space-y-3">
                {/* Trainer Portrait (Clean picture without text overlays, highly responsive aspect ratio) */}
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-zinc-100/95 flex-shrink-0">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle clean frame border overlay */}
                  <div className="absolute inset-0 border border-black/5 rounded-xl pointer-events-none"></div>
                </div>

                {/* Meta Header */}
                <div className="flex items-center justify-between gap-3 border-b border-zinc-200/70 pb-2">
                  <span className="inline-flex items-center gap-1 text-[8px] font-mono text-[#78C2C0] bg-[#78C2C0]/10 border border-[#78C2C0]/20 px-2 py-0.5 rounded font-black tracking-widest uppercase">
                    <Trophy className="w-3 h-3 text-[#78C2C0]" /> {trainer.experience.split('.')[0]}
                  </span>
                  
                  {/* Social links */}
                  <div className="flex items-center gap-1.5">
                    {trainer.socialLinks.instagram && (
                      <a
                        href={`https://${trainer.socialLinks.instagram}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-6.5 h-6.5 rounded-lg bg-zinc-100 hover:bg-[#78C2C0]/10 border border-zinc-200 hover:border-[#78C2C0]/30 flex items-center justify-center text-zinc-500 hover:text-[#78C2C0] transition-all"
                        aria-label="Instagram Profile"
                      >
                        <Instagram className="w-3 h-3" />
                      </a>
                    )}
                    {trainer.socialLinks.twitter && (
                      <a
                        href={`https://${trainer.socialLinks.twitter}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-6.5 h-6.5 rounded-lg bg-zinc-100 hover:bg-[#78C2C0]/10 border border-zinc-200 hover:border-[#78C2C0]/30 flex items-center justify-center text-zinc-500 hover:text-[#78C2C0] transition-all"
                        aria-label="Twitter Profile"
                      >
                        <Twitter className="w-3 h-3" />
                      </a>
                    )}
                    {trainer.socialLinks.linkedin && (
                      <a
                        href={`https://${trainer.socialLinks.linkedin}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-6.5 h-6.5 rounded-lg bg-zinc-100 hover:bg-[#78C2C0]/10 border border-zinc-200 hover:border-[#78C2C0]/30 flex items-center justify-center text-zinc-500 hover:text-[#78C2C0] transition-all"
                        aria-label="LinkedIn Profile"
                      >
                        <Linkedin className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Info Text Nodes */}
                <div className="text-left space-y-1">
                  <span className="font-mono text-[8.5px] text-[#78C2C0] font-black uppercase tracking-widest">
                    {trainer.role}
                  </span>
                  <h3 className="font-heading text-base font-black text-zinc-900 uppercase tracking-tight leading-tight">
                    {trainer.name}
                  </h3>
                  <p className="font-serif text-[10px] italic text-zinc-500 tracking-tight leading-none pb-1.5 border-b border-zinc-100">
                    {trainer.specialty}
                  </p>
                  <p className="font-sans text-[10.5px] text-zinc-600 leading-normal font-normal pt-1 flex-grow">
                    {trainer.bio}
                  </p>
                </div>
              </div>

              {/* Book session Callback footer row */}
              <div className="pt-3 mt-3 border-t border-zinc-100 text-left">
                <button
                  onClick={() => onTrainerSelect(trainer.id)}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-[#78C2C0] border border-zinc-200/80 hover:border-[#78C2C0] text-zinc-800 hover:text-black transition-all text-[9px] font-heading font-black tracking-widest uppercase cursor-pointer"
                >
                  <span>Request Private Slot</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover:text-black transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
