import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesList from './components/ServicesList';
import Troubleshooter from './components/Troubleshooter';
import BookingSystem from './components/BookingSystem';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Phone, MessageSquareCode, ShieldAlert, ArrowUpCircle } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<'refrigerator' | 'microwave' | 'washing-machine' | ''>('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show Back To Top button and sync active Nav Section
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = ['home', 'services', 'diagnostics', 'booking', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 200;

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

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectService = (category: 'refrigerator' | 'microwave' | 'washing-machine') => {
    setSelectedCategory(category);
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-neutral-100 font-sans selection:bg-red-650 selection:text-white pb-12 sm:pb-0">
      
      {/* Top Warning Banner for Geographic Limits & Billing Clarity */}
      <div className="bg-red-950/70 border-b border-red-900/30 text-center py-2 px-4 shadow-md z-40 relative">
        <p className="text-xs font-mono font-medium text-red-400 flex items-center justify-center flex-wrap gap-2">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>Serving strictly in Chawani, Cantonment, Chh. Sambhajinagar. (Not available in Pune). Transparent Labor Billing – No Diagnostics Rates Charged!</span>
        </p>
      </div>

      {/* Navigation Layer */}
      <Navbar onNavigate={setActiveSection} activeSection={activeSection} />

      {/* Core Landings */}
      <main className="divide-y divide-neutral-900">
        <Hero onNavigate={setActiveSection} />
        
        <ServicesList onSelectService={handleSelectService} />
        
        <Troubleshooter />
        
        <BookingSystem selectedCategory={selectedCategory} />
        
        <Testimonials />
        
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer onNavigate={setActiveSection} />

      {/* Back to top helper */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-20 sm:bottom-6 right-6 z-40 bg-red-650 hover:bg-red-550 text-white p-2.5 rounded-full shadow-lg hover:translate-y-[-2px] transition pointer-events-auto"
        >
          <ArrowUpCircle className="w-5 h-5" />
        </button>
      )}

      {/* Persistent Bottom Mobile Speed-Helpline Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-neutral-950/95 backdrop-blur-md border-t border-neutral-900 py-2.5 px-4 flex sm:hidden items-center justify-between gap-4">
        
        <a
          href="tel:9850022033"
          className="flex-1 flex items-center justify-center space-x-2 py-3 bg-neutral-900 rounded-xl text-neutral-250 border border-neutral-850 hover:border-neutral-800"
          id="mobile-sticky-call"
        >
          <Phone className="w-4 h-4 text-red-500 fill-red-500/10" />
          <span className="text-xs font-black font-mono">Call Rep: 9850022033</span>
        </a>

        <a
          href="https://wa.me/919850022033?text=Hello%20Shri%20Balaji%20Refrigeration,%20I%20reside%20in%20Chawani%20and%20need%20to%20arrange%20refrigerator%2Fwashing%20machine%2Fmicrowave%20repairs."
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center space-x-1.5 py-3 bg-red-600 rounded-xl text-white font-black"
          id="mobile-sticky-whatsapp"
        >
          <MessageSquareCode className="w-4 h-4" />
          <span className="text-xs">Chat WhatsApp</span>
        </a>
        
      </div>

    </div>
  );
}

