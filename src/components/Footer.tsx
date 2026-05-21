import { Wrench, Phone, MessageSquareCode, Clock, MapPin, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLink = (id: string) => {
    onNavigate(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-black border-t border-neutral-900 pt-16 pb-8 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-900">
          
          {/* Logo & Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => handleLink('home')}>
              <div className="bg-red-650 text-white p-2 rounded-lg">
                <Wrench className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-white uppercase">
                  Shri Balaji
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-red-500 font-bold">
                  refrigeration & repairing
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
              Shri Balaji Refrigeration Repairing delivers top-tier doorstep technical solutions for single, double, and smart multi-door refrigerators, microwave ovens, and automatic washing machines.
            </p>

            <div className="flex items-center space-x-2 text-xs text-neutral-500">
              <span className="w-2 h-2 rounded-full bg-red-650 animate-pulse" />
              <span>Sovereign Local Care Centre in Cantonment, Sambhajinagar</span>
            </div>
          </div>

          {/* Quick links shortcut Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-widest font-mono">
              Appliance Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-red-500 transition text-neutral-450 hover:underline text-left cursor-pointer"
                >
                  ❄️ Refrigerator Gas Charging & Leak Fixed
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-red-500 transition text-neutral-450 hover:underline text-left cursor-pointer"
                >
                  🔥 Microwave Magnetron & Touchpad Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-red-500 transition text-neutral-450 hover:underline text-left cursor-pointer"
                >
                  🌀 Washing Machine Spin Motor & Tub Alignment
                </button>
              </li>
            </ul>
          </div>

          {/* Business Hours Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-widest font-mono">
              Working Timings
            </h4>
            <div className="space-y-2.5 text-xs text-neutral-400">
              <span className="flex items-center">
                <Clock className="w-3.5 h-3.5 text-red-500 mr-2 shrink-0" />
                Mon – Sun: 8 AM – 9 PM
              </span>
              <span className="text-[10px] text-neutral-500 font-mono block">
                (Available emergency doorstep visits on Sunday)
              </span>
            </div>
          </div>

          {/* Fast Mobile Call Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-widest font-mono">
              Repair Desk Helpline
            </h4>
            <div className="space-y-3.5">
              <a
                href="tel:9850022033"
                className="flex items-center space-x-2.5 p-3 rounded-xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 hover:border-red-900/30 transition group"
              >
                <Phone className="w-4 h-4 text-red-500 fill-red-500/10 group-hover:scale-110 transition" />
                <span className="text-xs sm:text-sm font-bold font-mono text-neutral-200 group-hover:text-white">
                  9850022033
                </span>
              </a>

              <a
                href="https://wa.me/919850022033?text=Hello%20Shri%20Balaji%20Refrigeration"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2.5 p-3 rounded-xl bg-red-950/20 hover:bg-red-950/40 border border-red-900/20 hover:border-red-950 text-red-500 transition justify-center font-bold text-xs cursor-pointer"
              >
                <MessageSquareCode className="w-4 h-4" />
                <span>Instant WhatsApp Help</span>
              </a>
            </div>
          </div>

        </div>

        {/* Outer subfooter details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
          <div>
            &copy; {currentYear} Shri Balaji Refrigeration Repairing. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-2">
            <span>Serviced on-site in Chawani, Cantonment, Chh. Sambhajinagar</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
