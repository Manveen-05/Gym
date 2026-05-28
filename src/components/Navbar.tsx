import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onJoinClick: () => void;
  activeSection: string;
  onNavigate?: (href: string) => void;
}

export default function Navbar({ onJoinClick, activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Our Services', href: '#programs' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Memberships', href: '#memberships' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      const element = document.querySelector(href);
      if (element) {
        const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({
          top: topOffset,
          behavior: 'smooth',
        });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-4 bg-brand-black/80 backdrop-blur-md border-b border-white/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo (Reflecting uploaded design) */}
          <a
            href="#home"
            onClick={(e) => handleClick(e, '#home')}
            className="flex items-center gap-2.5 group focus:outline-none"
            id="nav-logo"
          >
            <div className="relative w-11 h-11 flex items-center justify-center">
              {/* High-fidelity Brand Logo reflecting the circular sprinter in black, white, and teal */}
              <svg
                viewBox="0 0 100 100"
                className="w-11 h-11 text-[#78C2C0] transition-transform duration-300 group-hover:scale-105"
              >
                {/* Outer concentric thin circles */}
                <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.45" fill="none" />
                <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" fill="none" />
                
                {/* Core Solid Black circle */}
                <circle cx="50" cy="50" r="36" fill="#000000" />
                
                {/* Calligraphic sprinter illustration matching the uploaded design */}
                <g strokeLinecap="round" strokeLinejoin="round" fill="none">
                  {/* Dynamic background White swoosh trails outlining the contour */}
                  <path 
                    d="M 43,30 C 50,28 61,31 63,44 C 65,55 52,65 44,71" 
                    stroke="#FFFFFF" 
                    strokeWidth="2.5" 
                    strokeOpacity="0.9"
                  />
                  <path 
                    d="M 50,36 C 55,40 58,47 54,54" 
                    stroke="#FFFFFF" 
                    strokeWidth="1.5" 
                    strokeOpacity="0.8"
                  />

                  {/* Elegant teal head circle */}
                  <circle cx="39" cy="23" r="3.5" fill="#78C2C0" />
                  
                  {/* Front Arm Sweep / Torso leading line */}
                  <path 
                    d="M 43,25 C 49,21 58,25 61,34 C 63,39 58,42 53,44" 
                    stroke="#78C2C0" 
                    strokeWidth="3.2" 
                  />
                  
                  {/* Spine and hip balance */}
                  <path 
                    d="M 39,29 C 43,33 45,41 42,50" 
                    stroke="#78C2C0" 
                    strokeWidth="4" 
                  />

                  {/* Sprinter bent leg forward knee drive */}
                  <path 
                    d="M 42,50 C 47,46 55,48 59,58 C 61,62 57,65 55,65" 
                    stroke="#78C2C0" 
                    strokeWidth="3.5" 
                  />

                  {/* High speed backward legs */}
                  <path 
                    d="M 39,44 C 35,49 32,55 28,62" 
                    stroke="#78C2C0" 
                    strokeWidth="3" 
                  />
                  <path 
                    d="M 36,49 C 32,53 31,58 27,65" 
                    stroke="#FFFFFF" 
                    strokeWidth="2" 
                  />
                </g>
              </svg>
            </div>

            <div className="flex items-baseline gap-0.5 select-none text-2xl">
              <span className="font-heading font-extrabold tracking-tight text-[#78C2C0] bg-clip-text">Body</span>
              <span className="font-serif font-black tracking-tighter text-white italic">Woke</span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`relative font-sans text-xs uppercase tracking-widest font-semibold transition-colors duration-300 focus:outline-none ${
                    active ? 'text-brand-cyan' : 'text-brand-silver hover:text-white'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-brand-cyan transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 hover:w-full'
                    }`}
                  ></span>
                </a>
              );
            })}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-brand-cyan transition-colors"
              aria-label="Toggle menu"
              id="mobile-menu-trigger"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-brand-black/95 backdrop-blur-lg flex flex-col justify-center px-12 transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible translate-x-0' : 'opacity-0 invisible translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6 text-left my-auto">
          {navLinks.map((link, idx) => {
            const active = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`text-2xl font-heading font-bold uppercase tracking-widest transition-colors duration-300 ${
                  active ? 'text-brand-cyan' : 'text-zinc-500 hover:text-white'
                }`}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
