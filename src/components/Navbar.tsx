import { useState, useEffect } from 'react';
import { Phone, MessageSquareCode, Menu, X, Shield, Wrench, Clock, MapPin } from 'lucide-react';

interface NavbarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Our Services', id: 'services' },
    { label: 'Auto Troubleshooter', id: 'diagnostics' },
    { label: 'Book Appointment', id: 'booking' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="bg-neutral-950 text-neutral-400 text-xs py-2 px-4 border-b border-neutral-900 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-mono">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-neutral-400">
              <Clock className="w-3.5 h-3.5 text-red-500 mr-1.5" />
              Hours: 8:00 AM – 9:00 PM (Everyday)
            </span>
            <span className="flex items-center text-neutral-400">
              <MapPin className="w-3.5 h-3.5 text-red-500 mr-1.5" />
              Chawani, Chh. Sambhajinagar
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-red-500 font-semibold flex items-center">
              <Shield className="w-3.5 h-3.5 mr-1" /> Verified Local Service
            </span>
          </div>
        </div>
      </div>

      <nav
        id="main-nav"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-black/95 backdrop-blur-md py-3 shadow-lg shadow-red-950/10 border-b border-red-950/20'
            : 'bg-black py-5 border-b border-neutral-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              className="flex items-center space-x-2.5 cursor-pointer group"
              onClick={() => handleClick('home')}
            >
              <div className="bg-red-600 text-black p-2 rounded-lg group-hover:bg-red-500 transition-colors shadow-lg shadow-red-600/25">
                <Wrench className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-red-600 transition-colors group-hover:text-red-500 uppercase select-none flex items-center">
                  Shri Balaji
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-400 font-semibold">
                  Refrigeration & repairing
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeSection === item.id
                      ? 'text-red-500 bg-red-950/40 border border-red-900/40 shadow-inner'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-900/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Desktop Quick Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              <a
                href="tel:9850022033"
                className="flex items-center space-x-2 px-4 py-2 rounded-xl text-neutral-200 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 transition"
                id="call-now-desktop"
              >
                <Phone className="w-4 h-4 text-red-500 fill-red-500/20" />
                <span className="text-sm font-bold font-mono">9850022033</span>
              </a>
              <a
                href="https://wa.me/919850022033?text=Hello%20Shri%20Balaji%20Refrigeration,%20I%20want%20to%20book%20a%20repair%20service."
                target="_blank"
                rel="noreferrer"
                id="whatsapp-chat-desktop"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-md shadow-red-600/20 hover:shadow-red-600/40 transition"
              >
                <MessageSquareCode className="w-4 h-4" />
                <span>Instant Chat</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 focus:outline-none"
                aria-expanded="false"
                id="mobile-menu-toggle"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-screen opacity-100 scale-100 py-4' : 'max-h-0 opacity-0 scale-95 pointer-events-none'
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 mx-4 bg-neutral-950 rounded-xl border border-neutral-900 p-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition ${
                  activeSection === item.id
                    ? 'bg-red-950/50 text-red-500 border-l-4 border-red-600'
                    : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 mt-2 border-t border-neutral-900 flex flex-col space-y-2.5">
              <a
                href="tel:9850022033"
                id="call-now-mobile"
                className="flex items-center justify-center space-x-2 px-4 py-3.5 rounded-lg text-neutral-200 bg-neutral-900 text-center font-bold font-mono"
              >
                <Phone className="w-4 h-4 text-red-500" />
                <span>9850022033</span>
              </a>
              <a
                href="https://wa.me/919850022033?text=Hello%20Shri%20Balaji%20Refrigeration,%20I%20want%20to%20book%20a%20repair%20service."
                target="_blank"
                rel="noreferrer"
                id="whatsapp-chat-mobile"
                className="flex items-center justify-center space-x-2 px-4 py-3.5 rounded-lg bg-red-600 text-white text-center font-bold"
              >
                <MessageSquareCode className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
