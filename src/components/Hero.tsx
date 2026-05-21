import { Shield, Sparkles, Star, Phone, CheckCircle, Flame } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-black pt-8 pb-16 lg:pt-16 lg:pb-28">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-red-950/25 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -left-12 top-48 w-72 h-72 bg-neutral-950/80 rounded-full border border-red-900/10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Main Copy Column */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-center">
            
            {/* Tagline */}
            <div className="inline-flex items-center space-x-2 self-start px-3.5 py-1.5 rounded-full bg-red-950/40 border border-red-900/30 text-red-500 text-xs sm:text-sm font-semibold select-none mb-6">
              <Sparkles className="w-4 h-4 text-red-400" />
              <span>Expert Appliance Care in Chh. Sambhajinagar</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-tight">
              Shri Balaji <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-red-500 inline-block drop-shadow-[0_2px_15px_rgba(220,38,38,0.3)]">
                Refrigeration
              </span> <br />
              & Repairing Services
            </h1>

            {/* Description */}
            <p className="mt-5 text-base sm:text-lg text-neutral-300 max-w-2xl font-light leading-relaxed">
              When your critical kitchen or laundry appliance breaks down, get reliable, high-speed repair solutions. We specialize in servicing <span className="text-white font-medium">Refrigerators</span>, <span className="text-white font-medium">Microwave Ovens</span>, and <span className="text-white font-medium">Washing Machines</span> right at your doorstep.
            </p>

            {/* Location & Speed highlights */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs sm:text-sm text-neutral-400">
              <span className="flex items-center">
                <CheckCircle className="w-4.5 h-4.5 text-red-500 mr-2 shrink-0" />
                No Hidden Rates
              </span>
              <span className="flex items-center">
                <CheckCircle className="w-4.5 h-4.5 text-red-500 mr-2 shrink-0" />
                Service Center in Chawani, Chh. Sambhajinagar
              </span>
              <span className="flex items-center">
                <CheckCircle className="w-4.5 h-4.5 text-red-500 mr-2 shrink-0" />
                Same-Day Doorstep Service
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9850022033"
                id="hero-call-now"
                className="flex items-center justify-center space-x-3 px-8 py-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-lg shadow-lg shadow-red-600/35 hover:-translate-y-0.5 transition duration-200"
              >
                <Phone className="w-5 h-5 fill-white/20" />
                <span>Call 9850022033</span>
              </a>
              <button
                onClick={() => {
                  const el = document.getElementById('booking');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center px-8 py-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-100 font-bold text-lg border border-neutral-800 hover:border-neutral-700 hover:-translate-y-0.5 transition duration-200"
              >
                Book Appointment
              </button>
            </div>

            {/* Features list (trust triggers) */}
            <div className="mt-10 pt-10 border-t border-neutral-900 grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-red-500 font-mono">15+</span>
                <span className="text-xs sm:text-sm text-neutral-400 mt-1 uppercase tracking-wider">Years of Trust</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-red-500 font-mono">2,500+</span>
                <span className="text-xs sm:text-sm text-neutral-400 mt-1 uppercase tracking-wider">Appliance Restored</span>
              </div>
              <div className="flex flex-col col-span-2 md:col-span-1 border-t md:border-t-0 border-neutral-900 pt-4 md:pt-0">
                <span className="text-2xl sm:text-3xl font-black text-red-500 font-mono flex items-center">
                  4.9 <Star className="w-5 h-5 text-red-500 fill-red-500 ml-1 inline" />
                </span>
                <span className="text-xs sm:text-sm text-neutral-400 mt-1 uppercase tracking-wider">Verified Rating</span>
              </div>
            </div>

          </div>

          {/* Graphical/Illustrative Column */}
          <div className="mt-12 lg:mt-0 lg:col-span-5 xl:col-span-4 relative flex justify-center">
            {/* Geometric visual box */}
            <div className="relative w-full max-w-[340px] sm:max-w-[365px] bg-gradient-to-b from-neutral-900 to-black p-6 rounded-3xl border border-neutral-800 shadow-2xl">
              
              {/* Badge overlay */}
              <div className="absolute -top-4 -right-4 bg-red-650 text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-xl border border-red-500 shadow-lg shadow-red-600/30 flex items-center animate-bounce">
                <Flame className="w-3.5 h-3.5 mr-1" />
                No.1 in Chawani
              </div>

              <div className="space-y-4">
                <div className="text-sm font-semibold text-neutral-400 uppercase tracking-widest font-mono border-b border-neutral-900 pb-3">Our Core Guarantee</div>
                
                <div className="flex items-start space-x-3">
                  <div className="mt-1 bg-red-950/60 p-1.5 rounded-lg text-red-500 border border-red-900/30">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-200">100% Genuine Spare Parts</h4>
                    <p className="text-xs text-neutral-400 mt-1">We utilize only original company spares with warranties for long-term peace of mind.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-1 bg-red-950/60 p-1.5 rounded-lg text-red-500 border border-red-900/30">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-200">Experienced Doorstep Technicians</h4>
                    <p className="text-xs text-neutral-400 mt-1">Our technicians carry professional test kits to resolve 90% of failures in a single visit.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-1 bg-red-950/60 p-1.5 rounded-lg text-red-500 border border-red-900/30">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-200">Fast Support Call-Line</h4>
                    <p className="text-xs text-neutral-400 mt-1">Immediate customer response directly with the operations lead, no automated phone maze.</p>
                  </div>
                </div>

                <div className="border-t border-neutral-900 pt-4 mt-2">
                  <div className="p-3 bg-red-950/20 rounded-xl border border-red-900/10 text-center">
                    <span className="text-xs text-neutral-300 font-mono block">Call us directly now at</span>
                    <a href="tel:9850022033" className="text-lg font-black text-red-500 font-mono hover:underline inline-block mt-0.5">
                      +91 9850022033
                    </a>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
