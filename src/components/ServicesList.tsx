import { Wrench, ShieldAlert, CheckCircle, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';

interface ServicesListProps {
  onSelectService: (category: 'refrigerator' | 'microwave' | 'washing-machine') => void;
}

export default function ServicesList({ onSelectService }: ServicesListProps) {
  return (
    <section id="services" className="bg-black py-16 sm:py-24 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-red-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] font-mono">
            Professional Assistance
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
            Repair & Maintenance Services
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 font-light max-w-xl mx-auto">
            From complete cooling failures to minor tuning, we restore your appliances back to operational efficiency with genuine components and certified procedures.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 lg:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="flex flex-col bg-neutral-950 rounded-2xl border border-neutral-900 overflow-hidden hover:border-red-950 hover:shadow-2xl hover:shadow-red-950/20 transition-all duration-300 group"
            >
              {/* Photo Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-neutral-900 border-b border-neutral-900">
                <img
                  src={service.image}
                  alt={service.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
                
                {/* Visual Category Pill */}
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-black/80 border border-neutral-800 text-[10px] font-bold tracking-widest uppercase text-red-500 font-mono">
                  {service.category.replace('-', ' ')}
                </div>
              </div>

              {/* Service Details info */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors uppercase tracking-tight">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-sm text-neutral-400 font-light leading-relaxed">
                    {service.description}
                  </p>

                  {/* Common repaired bugs list */}
                  <div className="mt-6">
                    <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-widest font-mono flex items-center mb-3">
                      <Wrench className="w-3.5 h-3.5 text-red-500 mr-2" /> What We Repair:
                    </h4>
                    <ul className="space-y-2">
                      {service.commonIssues.map((issue, idx) => (
                        <li key={idx} className="flex items-start text-xs text-neutral-300">
                          <CheckCircle className="w-3.5 h-3.5 text-red-500/80 mr-2 mt-0.5 shrink-0" />
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Preventive Care tips */}
                  <div className="mt-6 p-4 rounded-xl bg-red-950/10 border border-red-950/25">
                    <h4 className="text-xs font-bold text-red-400 uppercase tracking-widest font-mono flex items-center mb-2">
                      <ShieldAlert className="w-3.5 h-3.5 mr-1.5" /> Preventive Care Tip:
                    </h4>
                    <p className="text-[11px] leading-relaxed text-neutral-400 font-light">
                      {service.maintenanceTips[0] || 'Keep clean and inspect power connections regularly.'}
                    </p>
                  </div>
                </div>

                {/* Card Action */}
                <div className="mt-8 pt-5 border-t border-neutral-900">
                  <button
                    onClick={() => onSelectService(service.category)}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-850 text-neutral-200 hover:text-white font-bold text-sm border border-neutral-800 hover:border-neutral-700 transition"
                  >
                    <span>Instant Estimate & Book</span>
                    <ArrowRight className="w-4 h-4 text-red-500 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Quality Banner */}
        <div className="mt-16 sm:mt-24 p-8 rounded-3xl bg-neutral-950 border border-neutral-905 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-950/10 blur-3xl rounded-full" />
          <div className="relative z-10">
            <h4 className="text-lg sm:text-xl font-bold text-white uppercase tracking-tight">
              Looking for quick, specialized maintenance support?
            </h4>
            <p className="text-sm text-neutral-400 mt-1 font-light max-w-xl">
              We provide prompt doorstep visits within Chawani & surrounding localities of Chh. Sambhajinagar with original spares. No delays, no extra markup.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <a
              href="tel:9850022033"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-base shadow-md shadow-red-600/10"
            >
              <Wrench className="w-4.5 h-4.5" />
              <span>Direct Dial Support</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
