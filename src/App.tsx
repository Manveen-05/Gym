import React, { useState, useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Membership from './components/Membership';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [view, setView] = useState<'home' | 'reviews'>('home');
  const [selectedContactProgram, setSelectedContactProgram] = useState('strength');
  const [selectedContactMessage, setSelectedContactMessage] = useState('');
  const [activeSection, setActiveSection] = useState('home');

  // Handle navigations across different view boundaries gracefully
  const handleNavigate = (href: string) => {
    if (href === '#reviews') {
      setView('reviews');
      setActiveSection('reviews');
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      });
    } else {
      setView('home');
      const targetId = href.startsWith('#') ? href.slice(1) : href;
      
      const scrollToSection = () => {
        const el = document.getElementById(targetId);
        if (el) {
          const topOffset = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({
            top: topOffset,
            behavior: 'smooth',
          });
        }
      };

      // Since we are unmounting reviews and mounting home, the element might not exist immediately on view change
      if (view !== 'home') {
        setTimeout(scrollToSection, 50);
      } else {
        scrollToSection();
      }
    }
  };

  // Handle intersection observer to highlight currently active section in sticky Navbar
  useEffect(() => {
    if (view === 'reviews') {
      setActiveSection('reviews');
      return;
    }

    const sections = ['home', 'about', 'programs', 'trainers', 'memberships', 'gallery', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for trigger point precision
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  // CTA triggers scrolling straight to Contact Enquiry
  const handleOpenJoinNow = () => {
    setSelectedContactMessage('Inquiring about starting my fitness journey. Please connect soon with slot options!');
    handleNavigate('#contact');
  };

  const handleSelectProgram = (programId: string) => {
    let mappedVal = 'strength';
    let progName = 'Weight Training & Heavy Strength';
    if (programId.includes('zumba')) {
      mappedVal = 'zumba';
      progName = 'Zumba';
    } else if (programId.includes('aerobics')) {
      mappedVal = 'aerobics';
      progName = 'Aerobics & Bhangra';
    } else if (programId.includes('yoga')) {
      mappedVal = 'yoga';
      progName = 'Yoga';
    }
    setSelectedContactProgram(mappedVal);
    setSelectedContactMessage(`I am highly interested in starting the ${progName} program. Please let me know the batch timings and joining procedures!`);
    handleNavigate('#contact');
  };

  const handleSelectMembership = (membershipName: string) => {
    setSelectedContactMessage(`I am highly interested in enrolling in the "${membershipName}" package. Please coordinate with me regarding registration steps!`);
    handleNavigate('#contact');
  };

  const handleExplorePrograms = () => {
    handleNavigate('#programs');
  };

  return (
    <ReactLenis root>
      <div className="bg-brand-black text-brand-light font-sans min-h-screen relative overflow-x-hidden selection:bg-brand-cyan/30 selection:text-white">
        
        {/* Floating Glass Navbar */}
        <Navbar onJoinClick={handleOpenJoinNow} activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Main Page Core Node sections */}
        <main className="w-full">
          {view === 'home' ? (
            <div className="relative">
              {/* 1. Hero Block */}
              <div className="sticky top-0 z-0">
                <Hero onJoinClick={handleOpenJoinNow} onExploreClick={handleExplorePrograms} />
              </div>

              {/* 3. About Section */}
              <div className="sticky top-0 z-10 bg-white rounded-t-[2.5rem] shadow-[0_-30px_60px_rgba(0,0,0,0.8)] overflow-hidden">
                <About />
              </div>

              {/* 4. Programs Section */}
              <div className="sticky top-0 z-20 bg-brand-black rounded-t-[2.5rem] shadow-[0_-30px_60px_rgba(0,0,0,0.95)] overflow-hidden">
                <Programs onSelectProgram={handleSelectProgram} />
              </div>

              {/* 5. Trainers Showcase */}
              <div className="sticky top-0 z-30 bg-white rounded-t-[2.5rem] shadow-[0_-30px_60px_rgba(0,0,0,0.8)] overflow-hidden">
                <Trainers onTrainerSelect={handleSelectProgram} />
              </div>

              {/* 7. Membership Subscriptions */}
              <div className="sticky top-0 z-40 bg-[#050505] rounded-t-[2.5rem] shadow-[0_-30px_60px_rgba(0,0,0,0.95)] overflow-hidden">
                <Membership onSelectMembership={handleSelectMembership} />
              </div>

              {/* 9. Masonry responsive facility gallery */}
              <div className="sticky top-0 z-50 bg-brand-black rounded-t-[2.5rem] shadow-[0_-30px_60px_rgba(0,0,0,0.95)] overflow-hidden">
                <Gallery />
              </div>

              {/* 10. Forms, Open hours, and customized SVG maps */}
              <div className="sticky top-0 z-50 bg-white rounded-t-[2.5rem] shadow-[0_-30px_60px_rgba(0,0,0,0.8)] overflow-hidden">
                <Contact preSelectedProgram={selectedContactProgram} preSelectedMessage={selectedContactMessage} />
              </div>
            </div>
          ) : (
            <div className="pt-24 min-h-[85vh] bg-[#050505] text-white">
              {/* Elegant multi-page Back Control Nav */}
              <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-4">
                <button
                  onClick={() => handleNavigate('#home')}
                  className="inline-flex items-center gap-2 group text-zinc-400 hover:text-brand-cyan font-sans text-xs font-heading font-black tracking-widest uppercase transition-colors cursor-pointer"
                >
                  <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span> Back to Main Website
                </button>
              </div>

              {/* 8. Standing standalone Reviews sub-page */}
              <Testimonials />
            </div>
          )}
        </main>

        {/* 11. Custom digital clock Footer */}
        <Footer onNavigate={handleNavigate} />

      </div>
      <Analytics />
    </ReactLenis>
  );
}
