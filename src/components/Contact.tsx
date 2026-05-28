import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, ExternalLink } from 'lucide-react';

export default function Contact() {
  const [activeLocation, setActiveLocation] = useState<'downtown' | 'northside'>('downtown');

  const locations = {
    downtown: {
      name: 'Krishna Nagar Gym',
      address: 'Vijay Chowk, Krishna Nagar, East Delhi, Delhi 110051',
      phone: '+91 98112 34567',
      email: 'krishnanagar@bodywoke.com',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=BodyWoke+Vijay+Chowk+Krishna+Nagar+East+Delhi+Delhi+110051',
    },
    northside: {
      name: 'Mayur Vihar Gym',
      address: 'Acharya Niketan, Mayur Vihar, East Delhi, Delhi 110091',
      phone: '+91 98112 34568',
      email: 'mayurvihar@bodywoke.com',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=BodyWoke+Acharya+Niketan+Mayur+Vihar+East+Delhi+Delhi+110091',
    },
  };

  return (
    <section id="contact" className="py-14 md:py-16 bg-white text-zinc-900 relative sm:px-4 overflow-hidden">
      {/* Decorative Blur Decals */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#78C2C0]/5 blur-[160px] pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-[#78C2C0]/5 blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full font-sans">
        
        {/* Header Section */}
        <div className="text-center md:text-left mb-16 max-w-3xl">
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-zinc-900 tracking-tight leading-[0.95] uppercase">
            Visit Our <span className="text-zinc-400 font-serif italic lowercase font-normal font-sans">gyms</span>.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-zinc-650 mt-4 leading-relaxed font-normal">
            Awaken your physical potential at our premium facilities in East Delhi. Reach out directly or drop by for a tour of our high-performance zones.
          </p>
        </div>

        {/* Structure Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Branch Switcher & Details */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            
            {/* Location switcher */}
            <div className="flex gap-4 p-1.5 rounded-2xl bg-zinc-100 border border-zinc-200">
              <button
                onClick={() => setActiveLocation('downtown')}
                className={`flex-1 py-4 px-6 rounded-xl text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 ${
                  activeLocation === 'downtown'
                    ? 'bg-zinc-900 text-white shadow-[0_4px_15px_rgba(0,0,0,0.15)]'
                    : 'text-zinc-500 hover:text-zinc-900 bg-transparent'
                }`}
              >
                Krishna Nagar
              </button>
              <button
                onClick={() => setActiveLocation('northside')}
                className={`flex-1 py-4 px-6 rounded-xl text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 ${
                  activeLocation === 'northside'
                    ? 'bg-zinc-900 text-white shadow-[0_4px_15px_rgba(0,0,0,0.15)]'
                    : 'text-zinc-500 hover:text-zinc-900 bg-transparent'
                }`}
              >
                Mayur Vihar
              </button>
            </div>

            {/* Active Gym Card */}
            <div className="p-8 md:p-10 rounded-3xl border border-zinc-200 space-y-8 bg-zinc-50 flex-grow flex flex-col justify-between">
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] text-zinc-400 font-bold tracking-widest uppercase">
                    // ACTIVE ESTABLISHMENT
                  </p>
                  <h3 className="font-heading text-xl sm:text-2xl font-black text-zinc-900 uppercase tracking-tight">
                    {locations[activeLocation].name}
                  </h3>
                </div>

                {/* Details list */}
                <div className="space-y-6 pt-4 border-t border-zinc-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#78C2C0]/10 border border-[#78C2C0]/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-zinc-800" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-heading text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none">
                        Address
                      </p>
                      <p className="font-sans text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal">
                        {locations[activeLocation].address}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#78C2C0]/10 border border-[#78C2C0]/20 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-zinc-800" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-heading text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none">
                          Phone Hotline
                        </p>
                        <a 
                          href={`tel:${locations[activeLocation].phone.replace(/\s+/g, '')}`} 
                          className="font-sans text-xs sm:text-sm text-zinc-800 hover:underline font-bold"
                        >
                          {locations[activeLocation].phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#78C2C0]/10 border border-[#78C2C0]/20 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-zinc-800" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-heading text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none">
                          Electronic Mail
                        </p>
                        <a 
                          href={`mailto:${locations[activeLocation].email}`}
                          className="font-sans text-xs sm:text-sm text-zinc-700 hover:text-zinc-900 transition-colors"
                        >
                          {locations[activeLocation].email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Show Directions trigger (no map, direct button opening new tab Google Maps search page) */}
              <div className="pt-8">
                <a
                  href={locations[activeLocation].mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-zinc-900 text-white hover:bg-zinc-850 text-xs font-heading font-black tracking-widest uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.1)] hover:shadow-lg cursor-pointer animate-none"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Show Directions</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Column: Timings of Gym */}
          <div className="lg:col-span-5">
            <div className="p-8 md:p-10 rounded-3xl border border-zinc-200 space-y-8 bg-zinc-50 h-full flex flex-col justify-between">
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#78C2C0]/10 border border-[#78C2C0]/25 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-zinc-800" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-zinc-550 font-bold tracking-widest uppercase">
                      SCHEDULE MATRIX
                    </p>
                    <h3 className="font-heading text-lg font-black text-zinc-900 uppercase tracking-wider leading-none mt-1">
                      Gym Timings
                    </h3>
                  </div>
                </div>

                <p className="font-sans text-xs text-zinc-550 leading-relaxed font-normal">
                  Our gyms are structured to accommodate standard or extreme-early conditioning sessions alike. Train at your own pace across East Delhi.
                </p>

                <div className="space-y-4 pt-4 border-t border-zinc-200 font-mono text-xs text-zinc-750">
                  <div className="p-4 rounded-2xl bg-zinc-100 border border-zinc-200/80 flex flex-col sm:flex-row sm:justify-between gap-2">
                    <span className="font-black text-zinc-800 uppercase tracking-wider">
                      Weekday Revolutions
                    </span>
                    <span className="text-zinc-950 font-extrabold">
                      05:00 - 23:00 HOURS
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-100 border border-zinc-200/80 flex flex-col sm:flex-row sm:justify-between gap-2">
                    <span className="font-black text-zinc-800 uppercase tracking-wider">
                      Saturday Intensity
                    </span>
                    <span className="text-zinc-950 font-extrabold">
                      06:00 - 21:00 HOURS
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-100 border border-zinc-200/80 flex flex-col sm:flex-row sm:justify-between gap-2">
                    <span className="font-black text-zinc-500 uppercase tracking-wider">
                      Sunday Recovery & Mobility
                    </span>
                    <span className="text-zinc-500 font-extrabold">
                      07:00 - 18:00 HOURS
                    </span>
                  </div>
                </div>
              </div>

              {/* Dynamic status banner */}
              <div className="p-4 rounded-2xl bg-[#78C2C0]/10 border border-[#78C2C0]/20 text-center">
                <p className="font-sans text-[11px] text-zinc-800 leading-relaxed font-bold uppercase tracking-wider">
                  ✦ All active packages cover access to both gyms ✦
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
