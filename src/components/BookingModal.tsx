import React, { useState, useEffect } from 'react';
import { X, Calendar, User, ShieldCheck, Mail, Phone, Flame, Sparkles } from 'lucide-react';
import { programs, trainers } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedProgramId?: string;
  preSelectedMembershipName?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  preSelectedProgramId = '',
  preSelectedMembershipName = '',
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState('');
  const [trainerId, setTrainerId] = useState('');
  const [duration, setDuration] = useState('1'); // Months
  const [date, setDate] = useState('2026-06-01');
  const [timeSlot, setTimeSlot] = useState('08:00');
  const [isBooked, setIsBooked] = useState(false);

  useEffect(() => {
    if (preSelectedProgramId) {
      setProgramId(preSelectedProgramId);
    }
  }, [preSelectedProgramId]);

  if (!isOpen) return null;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsBooked(true);
  };

  const handleModalClose = () => {
    setIsBooked(false);
    onClose();
  };

  const selectedProgram = programs.find((p) => p.id === programId);
  const selectedTrainer = trainers.find((t) => t.id === trainerId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-brand-black/90 backdrop-blur-md cursor-pointer"
        onClick={handleModalClose}
      />

      {/* Main Modal Shell */}
      <div className="relative w-full max-w-lg rounded-3xl overflow-hidden glass-card border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] z-10 bg-brand-dark/95 flex flex-col justify-between">
        
        {/* Glow decal header */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent"></div>

        {/* Header Block */}
        <div className="p-6 md:p-8 flex items-center justify-between border-b border-white/5 bg-brand-black/30">
          <div className="text-left space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-mono font-black text-brand-cyan uppercase tracking-widest leading-none">
              <Sparkles className="w-3.5 h-3.5" />
              BIOMETRIC PROTOCOL INITIATION
            </div>
            <h3 className="font-heading text-lg sm:text-2xl font-black text-white uppercase tracking-tight">
              {preSelectedMembershipName ? 'Enroll in Membership' : 'Secure Coach Booking'}
            </h3>
          </div>
          
          <button
            onClick={handleModalClose}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/30 text-zinc-400 hover:text-red-500 transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Core Contents */}
        <div className="p-6 md:p-8 overflow-y-auto max-h-[70vh]">
          {isBooked ? (
            /* Success confirmation screen */
            <div className="space-y-6 text-center py-6">
              <div className="w-16 h-16 rounded-full bg-brand-cyan/10 border-2 border-brand-cyan flex items-center justify-center text-brand-cyan mx-auto shadow-[0_0_20px_rgba(88,230,230,0.25)] animate-float">
                <Flame className="w-8 h-8 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h4 className="font-heading text-xl font-black text-white uppercase tracking-wider">
                  Transformation Registered
                </h4>
                <p className="font-sans text-xs text-zinc-300 leading-relaxed max-w-md mx-auto">
                  Salutations, <span className="font-semibold text-white">{name}</span>. Your terminal record has been initialized securely. A secure entry pass QR code and diagnostic questionnaire have been piped to your inbox: <span className="font-semibold text-brand-cyan">{email}</span>.
                </p>
              </div>

              {/* Booking Metadata summary receipt */}
              <div className="p-4 rounded-2xl bg-brand-gray/50 border border-white/5 text-left font-mono text-[10px] space-y-2.5">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-zinc-500 uppercase">ACCESS TICKET MODEL</span>
                  <span className="text-brand-cyan font-bold uppercase">
                    {preSelectedMembershipName || 'SINGLE SESSION BLOCK'}
                  </span>
                </div>
                
                {programId && (
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-zinc-500 uppercase">CALIBRATOR ROUTINE</span>
                    <span className="text-white font-semibold uppercase">{selectedProgram?.name}</span>
                  </div>
                )}

                {trainerId && (
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-zinc-500 uppercase">ASSIGNED COMMANDER</span>
                    <span className="text-white font-bold uppercase">{selectedTrainer?.name}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase">FIRST SESSION DATE</span>
                  <span className="text-white font-semibold font-mono uppercase">
                    {date} // {timeSlot} HRS
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleModalClose}
                  className="px-8 py-3.5 rounded-full bg-brand-cyan hover:bg-white text-brand-black text-xs font-heading font-black tracking-widest uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(88,230,230,0.3)] cursor-pointer"
                >
                  Enter BodyWoke Central
                </button>
              </div>
            </div>
          ) : (
            /* Standard input forms */
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              
              {/* Display selection context */}
              {preSelectedMembershipName && (
                <div className="p-3.5 rounded-xl bg-brand-cyan/5 border border-brand-cyan/20 flex justify-between items-center text-left">
                  <div className="space-y-0.5">
                    <span className="font-mono text-[8.5px] text-brand-cyan font-bold uppercase tracking-widest">
                      SELECTION DETECTED
                    </span>
                    <p className="font-heading text-xs uppercase font-black text-white leading-none">
                      {preSelectedMembershipName} Access
                    </p>
                  </div>
                  <span className="font-sans text-[10px] text-brand-cyan font-semibold">Active Mode</span>
                </div>
              )}

              {/* Name field */}
              <div className="space-y-1.5 text-left">
                <label className="font-heading text-[10px] font-black uppercase text-zinc-400 tracking-wider flex items-center gap-1.5 leading-none">
                  <User className="w-3.5 h-3.5 text-zinc-500" />
                  Your Legal Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Johnathan Doe"
                  className="w-full px-4 py-3.5 rounded-lg bg-brand-gray border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-xs text-white focus:outline-none transition-all placeholder-zinc-600"
                />
              </div>

              {/* Contact coordinates row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="font-heading text-[10px] font-black uppercase text-zinc-400 tracking-wider flex items-center gap-1.5 leading-none">
                    <Mail className="w-3.5 h-3.5 text-zinc-500" />
                    Secure Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. jdoe@secure.com"
                    className="w-full px-4 py-3.5 rounded-lg bg-brand-gray border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-xs text-white focus:outline-none transition-all placeholder-zinc-600"
                  />
                </div>
                
                <div className="space-y-1.5 text-left">
                  <label className="font-heading text-[10px] font-black uppercase text-zinc-400 tracking-wider flex items-center gap-1.5 leading-none">
                    <Phone className="w-3.5 h-3.5 text-zinc-500" />
                    Mobile Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +1 (555) 555-0101"
                    className="w-full px-4 py-3.5 rounded-lg bg-brand-gray border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-xs text-white focus:outline-none transition-all placeholder-zinc-600"
                  />
                </div>
              </div>

              {/* Program & Coach Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="font-heading text-[10px] font-black uppercase text-zinc-400 tracking-wider block">
                    Routine Protocol
                  </label>
                  <select
                    value={programId}
                    onChange={(e) => setProgramId(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-lg bg-brand-gray border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-xs text-white focus:outline-none transition-all"
                  >
                    <option value="">No Active Program Selection</option>
                    {programs.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="font-heading text-[10px] font-black uppercase text-zinc-400 tracking-wider block">
                    Specialist Coach Assign
                  </label>
                  <select
                    value={trainerId}
                    onChange={(e) => setTrainerId(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-lg bg-brand-gray border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-xs text-white focus:outline-none transition-all"
                  >
                    <option value="">Coaches Pool (Automated assignment)</option>
                    {trainers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time coordination row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="font-heading text-[10px] font-black uppercase text-zinc-400 tracking-wider flex items-center gap-1.5 leading-none">
                    <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                    Target Launch Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 bg-brand-gray border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-xs text-white focus:outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="font-heading text-[10px] font-black uppercase text-zinc-400 tracking-wider block">
                    Slot Time Hours
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-lg bg-brand-gray border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-xs text-white focus:outline-none transition-all"
                  >
                    <option value="06:00">06:00 HOURS (Dawn Rise)</option>
                    <option value="08:00">08:00 HOURS (Early Shift)</option>
                    <option value="11:30">11:30 HOURS (Midday Core)</option>
                    <option value="15:00">15:00 HOURS (Afternoon Block)</option>
                    <option value="18:30">18:30 HOURS (Sunset Heavy)</option>
                    <option value="20:00">20:00 HOURS (Midnight Void)</option>
                  </select>
                </div>
              </div>

              {/* Terms Warning */}
              <div className="pt-2 flex gap-2.5 items-start text-left">
                <ShieldCheck className="w-4 h-4 text-brand-cyan/80 mt-0.5 flex-shrink-0" />
                <span className="font-sans text-[10px] text-zinc-500 leading-snug">
                  By executing validation, you authorize BodyWoke to verify medical and bio safety standards during your induction posture analysis. Standard encrypted storage holds your logs.
                </span>
              </div>

              {/* Submit triggers */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-brand-cyan hover:bg-white text-brand-black text-xs font-heading font-black tracking-widest uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(88,230,230,0.35)] cursor-pointer"
                >
                  Initiate Inductee Register
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
