import React, { useState } from 'react';
import { Phone, MapPin, Mail, MessageSquareCode, Clock, AlertCircle, Sparkles, Send } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [msgText, setMsgText] = useState('');
  const [sent, setSent] = useState(false);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      // Trigger WhatsApp redirection with prefilled custom text
      const waUrl = `https://wa.me/919850022033?text=Hello%20Shri%20Balaji%20Refrigeration!%20My%20name%20is%20${encodeURIComponent(name)}.%20Ph%3A%20${encodeURIComponent(phone)}.%20Message%3A%20${encodeURIComponent(msgText)}`;
      window.open(waUrl, '_blank');
      setName('');
      setPhone('');
      setMsgText('');
      setSent(false);
    }, 1000);
  };

  return (
    <section id="contact" className="bg-black py-16 sm:py-24 border-t border-neutral-900 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-950/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-red-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] font-mono">
            Direct Care Connect
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
            Get In Touch
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 font-light max-w-xl mx-auto">
            Ready to fix your refrigerator, washing machine, or microwave? Contact our head operator directly or initiate a support chat.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative items-stretch">
          
          {/* Contact details card column */}
          <div className="lg:col-span-5 bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-6 pb-3 border-b border-neutral-900">
                Contact Office Information
              </h3>

              <div className="space-y-6">
                
                {/* Contact phone number */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-950/60 p-3 rounded-2xl text-red-500 border border-red-900/30">
                    <Phone className="w-6 h-6 shrink-0" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest font-mono">
                      Call Support
                    </span>
                    <a href="tel:9850022033" className="block text-xl sm:text-2xl font-black text-white hover:text-red-500 transition font-mono mt-1">
                      9850022033
                    </a>
                    <span className="text-xs text-neutral-400 mt-1 block">Click number to dial directly.</span>
                  </div>
                </div>

                {/* Local Area Address */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-950/60 p-3 rounded-2xl text-red-500 border border-red-900/30">
                    <MapPin className="w-6 h-6 shrink-0" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest font-mono">
                      Service Center Location
                    </span>
                    <p className="text-base font-bold text-neutral-200 mt-1">
                      Chawani, Chh. Sambhajinagar
                    </p>
                    <span className="text-xs text-neutral-400 mt-1 block">Serving Chawani & surrounding neighborhoods inside Chh. Sambhajinagar.</span>
                  </div>
                </div>

                {/* Work timings */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-950/60 p-3 rounded-2xl text-red-500 border border-red-900/30">
                    <Clock className="w-6 h-6 shrink-0" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest font-mono">
                      Working Hours
                    </span>
                    <p className="text-base font-bold text-neutral-200 mt-1">
                      08:00 AM – 09:00 PM
                    </p>
                    <span className="text-xs text-neutral-400 mt-0.5 block">Open 7 days a week, including weekends.</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Geographical constraints warnings */}
            <div className="mt-8 pt-6 border-t border-neutral-900 space-y-3.5">
              <div className="p-4 bg-red-950/15 border border-red-900/10 rounded-2xl">
                <div className="flex items-start space-x-2.5">
                  <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-red-400 uppercase font-mono">Area Restrictions Policy</h5>
                    <p className="text-[11px] text-neutral-400 leading-relaxed mt-1">
                      We offer services exclusively in <span className="text-white font-medium">Chawani, Chh. Sambhajinagar</span>. We do **not** provide any services in Pune.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-emerald-950/15 border border-emerald-900/10 rounded-2xl">
                <div className="flex items-start space-x-2.5">
                  <Sparkles className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-emerald-400 uppercase font-mono">Transparent Billing Guarantee</h5>
                    <p className="text-[11px] text-neutral-400 leading-relaxed mt-1">
                      No obscure quotes or diagnostics rate calculations. Call-outs and repairs are billed exclusively on flat labor sheets transparently verified beforehand.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Quick Direct Message form column */}
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-2 pb-3 border-b border-neutral-900">
                Send Direct WhatsApp Inquiry
              </h3>
              <p className="text-xs text-neutral-400 mb-6 font-light">
                Need to attach photos or describe the breakdown? Fill out our pre-arranged WhatsApp request below, and click send. It will open instantly on WhatsApp safely.
              </p>

              <form onSubmit={handleMessageSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-mono mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kulkarni"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black border border-neutral-850 focus:border-red-650 rounded-xl py-3 px-4 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-mono mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9850022033"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-black border border-neutral-850 focus:border-red-650 rounded-xl py-3 px-4 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-mono mb-1.5">
                    What is wrong with your appliance? Describe repair details...
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="e.g. Samsung Single Door Fridge temperature sensor is glowing and cooling has stopped completely, needs water line cleaning also."
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    className="w-full bg-black border border-neutral-850 focus:border-red-650 rounded-xl py-3 px-4 text-xs text-white focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={sent}
                    className="w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-sm shadow-lg shadow-red-600/20 hover:scale-[1.01] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{sent ? 'Composing Message...' : 'Open Safe Whatsapp Chat Now'}</span>
                  </button>
                </div>

              </form>
            </div>

            {/* Micro map representation of Chawani, Chh. Sambhajinagar */}
            <div className="mt-8 p-4 bg-black border border-neutral-900 rounded-2xl">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest font-mono block mb-2">
                🧭 Geographic Dispatch Radius
              </span>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Our technicians are stationed right at Chawani, Cantonment area of Chh. Sambhajinagar. We guarantee express dispatch times of less than 1 hour to: <span className="text-white font-normal">Chawani, Cantonment, Military Station limits, Sambhaji Nagar downtown hubs</span>.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
