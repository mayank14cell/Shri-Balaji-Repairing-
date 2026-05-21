import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, MapPin, CheckCircle, Trash2, ListFilter, AlertTriangle, ShieldCheck } from 'lucide-react';
import { BookingRequest } from '../types';

interface BookingSystemProps {
  selectedCategory: 'refrigerator' | 'microwave' | 'washing-machine' | '';
}

export default function BookingSystem({ selectedCategory }: BookingSystemProps) {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Form states
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [applianceType, setApplianceType] = useState<'refrigerator' | 'microwave' | 'washing-machine'>('refrigerator');
  const [applianceModel, setApplianceModel] = useState('');
  const [issueType, setIssueType] = useState('Not cooling / temperature issues');
  const [description, setDescription] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTimeSlot, setBookingTimeSlot] = useState('09:00 AM - 12:00 PM');
  const [address, setAddress] = useState('');
  const [area, setArea] = useState('Chawani');
  const [city, setCity] = useState('Chh. Sambhajinagar');

  const issuesMap = {
    'refrigerator': [
      'Not cooling / temperature issues',
      'Gas charging / Gas leak repairing',
      'Defrost timer / Sensor thermostat replacement',
      'Water leaking from bottom or shelves',
      'Loud vibrating sounds / compressor noise',
      'Electrical PCB motherboard repair'
    ],
    'microwave': [
      'Not heating / cooking food is cold',
      'Sparking or arc lights during operation',
      'Touchpad keys / control buttons not responding',
      'Glass rotating tray is not spinning',
      'Fuse keeps blowing on door close',
      'Dead display / No power indicators'
    ],
    'washing-machine': [
      'Drum not spinning / agitating laundry',
      'Water leakage or draining filter clogged',
      'Extremely loud banging sound during high spin',
      'Water not locking / Inlet valve faulty',
      'Error code on screen / program stuck',
      'Complete motor jammed or PCB repair'
    ]
  };

  useEffect(() => {
    if (selectedCategory) {
      setApplianceType(selectedCategory);
      setIssueType(issuesMap[selectedCategory][0]);
    }
  }, [selectedCategory]);

  useEffect(() => {
    const saved = localStorage.getItem('balaji_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        setBookings([]);
      }
    } else {
      // Add a couple of beautiful aesthetic initial bookings to make the dashboard look populated and high-fidelity
      const defaultBookings: BookingRequest[] = [
        {
          id: 'B-8102',
          customerName: 'Mahendra Singh',
          customerPhone: '9850022033',
          applianceType: 'refrigerator',
          applianceModel: 'LG Inverter Double Door',
          issueType: 'Gas charging / Gas leak repairing',
          description: 'Low cooling in fresh food zone. Evaporator fan works.',
          bookingDate: '2026-05-22',
          bookingTimeSlot: '12:00 PM - 03:00 PM',
          address: 'House 44, Near Chawani Church, Chawani, Chh. Sambhajinagar',
          status: 'confirmed',
          createdAt: new Date().toISOString(),
          estimatedLaborCost: '₹650'
        }
      ];
      setBookings(defaultBookings);
      localStorage.setItem('balaji_bookings', JSON.stringify(defaultBookings));
    }
  }, []);

  const handleApplianceChange = (type: 'refrigerator' | 'microwave' | 'washing-machine') => {
    setApplianceType(type);
    setIssueType(issuesMap[type][0]);
  };

  // Submit appointment handler
  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Validations
    if (!customerName || !customerPhone || !address || !bookingDate) {
      setErrorMsg('Please fill in all mandatory fields (Name, Phone, Date, and Address Address).');
      return;
    }

    if (customerPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    // STRICT GEOGRAPHY RULE: NO PUNE ALLOWED, must be Sambhajinagar/Chawani area
    const checkAddressLower = `${address.toLowerCase()} ${city.toLowerCase()}`;
    if (checkAddressLower.includes('pune')) {
      setErrorMsg('Oops! Shri Balaji Refrigeration only serves Chh. Sambhajinagar areas. We are strictly unavailable in Pune.');
      return;
    }

    // Determine estimated labor fee range based on appliance and issue (strictly avoiding diagnostics rate terminology)
    let estimatedLabor = '₹350 - ₹750';
    if (applianceType === 'refrigerator') {
      estimatedLabor = issueType.includes('Gas') ? '₹850 - ₹1200' : '₹450 - ₹800';
    } else if (applianceType === 'microwave') {
      estimatedLabor = issueType.includes('Touchpad') || issueType.includes('PCB') ? '₹550 - ₹900' : '₹350 - ₹600';
    } else if (applianceType === 'washing-machine') {
      estimatedLabor = issueType.includes('motor') || issueType.includes('PCB') ? '₹600 - ₹1100' : '₹400 - ₹750';
    }

    const newBooking: BookingRequest = {
      id: `B-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      customerPhone,
      applianceType,
      applianceModel: applianceModel || 'Not Specified',
      issueType,
      description: description || 'No secondary details provided.',
      bookingDate,
      bookingTimeSlot,
      address: `${address.trim()}, ${area}, ${city}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
      estimatedLaborCost: estimatedLabor
    };

    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem('balaji_bookings', JSON.stringify(updated));

    // Reset Form
    setCustomerName('');
    setCustomerPhone('');
    setApplianceModel('');
    setDescription('');
    setBookingDate('');
    setSuccessMsg(`Success! Appointment requested under Slot Code ${newBooking.id}. We will dispatch our Chawani expert.`);

    // Scroll table into view
    setTimeout(() => {
      const el = document.getElementById('bookings-list');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('balaji_bookings', JSON.stringify(updated));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-emerald-950 text-emerald-400 border-emerald-900';
      case 'confirmed': return 'bg-blue-950 text-blue-400 border-blue-900';
      case 'technician_assigned': return 'bg-yellow-950 text-yellow-400 border-yellow-900';
      default: return 'bg-red-950/70 text-red-400 border-red-900/30';
    }
  };

  return (
    <section id="booking" className="bg-black py-16 sm:py-24 border-t border-neutral-900 relative">
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-red-950/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-red-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] font-mono">
            Sambhajinagar Doorstep Care
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
            Schedule a Repair Visit
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 font-light max-w-2xl mx-auto">
            Book within seconds. No upfront fees or obscure charges—just high-fidelity local repair work on Refrigerators, Microwaves, and Washing Machines in Chawani.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Booking Form Card */}
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 relative">
            
            <h3 className="text-xl font-bold text-white uppercase tracking-tight pb-4 border-b border-neutral-900 mb-6">
              Enter Appliance Details
            </h3>

            {successMsg && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 text-emerald-400 border border-emerald-900 text-sm flex items-start space-x-2 animate-fadeIn">
                <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-red-950/40 text-red-400 border border-red-900/40 text-sm flex items-start space-x-2 animate-fadeIn">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleBook} className="space-y-5">
              
              {/* Top Row: Client Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                    Customer Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Patel"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 pl-11 pr-4 text-sm text-white font-medium focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                    Phone Number (10-Digit) *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="e.g. 9850022033"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 pl-11 pr-4 text-sm text-white font-mono focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Middle Row: Appliance Select & Model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                    Appliance Category *
                  </label>
                  <select
                    value={applianceType}
                    onChange={(e) => handleApplianceChange(e.target.value as any)}
                    className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 px-4 text-sm text-white focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="refrigerator">Refrigerator Repairing</option>
                    <option value="microwave">Microwave Repairing</option>
                    <option value="washing-machine">Washing Machine Repairing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                    Appliance Brand & Model (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. LG, Samsung Double Door"
                    value={applianceModel}
                    onChange={(e) => setApplianceModel(e.target.value)}
                    className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 px-4 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Core issue selection */}
              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                  Primary Issue / Failure Type *
                </label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 px-4 text-sm text-white focus:outline-none transition-colors cursor-pointer"
                >
                  {issuesMap[applianceType].map((issue, idx) => (
                    <option key={idx} value={issue}>
                      {issue}
                    </option>
                  ))}
                </select>
              </div>

              {/* Detailed symptoms description */}
              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                  Secondary Symptoms or Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Cooling works sometimes, but makes sound every hour. Need technician in the evening."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 px-4 text-sm text-white focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Row: Date and Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                    Preferred Visit Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
                    <input
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                    Preferred Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
                    <select
                      value={bookingTimeSlot}
                      onChange={(e) => setBookingTimeSlot(e.target.value)}
                      className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="08:00 AM - 11:00 AM">Morning (08 AM - 11 AM)</option>
                      <option value="11:00 AM - 02:00 PM">Midday (11 AM - 02 PM)</option>
                      <option value="02:00 PM - 05:00 PM">Afternoon (02 PM - 05 PM)</option>
                      <option value="05:00 PM - 08:00 PM">Evening (05 PM - 08 PM)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Geographic controls - Location input */}
              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono mb-2">
                  Doorstep Street Address & Landmark *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flat 301, Balaji Residency, Near Military Gate"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-black border border-neutral-800 focus:border-red-600 rounded-xl py-3 px-4 text-sm text-white focus:outline-none transition-colors mb-3"
                />
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-neutral-500 uppercase font-mono tracking-wider mb-1">
                      Service Locality
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full bg-black border border-neutral-900 rounded-lg py-2 px-3 text-xs text-neutral-300 focus:outline-none"
                    >
                      <option value="Chawani">Chawani (Locality)</option>
                      <option value="Chawani Cantt">Chawani Cantonment</option>
                      <option value="Near Chawani Church">Near Chawani Church</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-neutral-500 uppercase font-mono tracking-wider mb-1">
                      District (No Pune Allowed)
                    </label>
                    <input
                      type="text"
                      disabled
                      value={city}
                      className="w-full bg-neutral-900 border border-neutral-950 text-neutral-400 text-xs py-2 px-3 rounded-lg font-semibold"
                    />
                  </div>
                </div>
              </div>

              {/* Submit triggers */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-base shadow-lg shadow-red-600/30 transition duration-150 cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Confirm Doorstep Appointment Request</span>
                </button>
                <span className="block text-center text-[10px] text-neutral-500 font-mono mt-3">
                  STRICT TRANSPARENCY: Repair labor charges will be calculated transparently without diagnostics rates.
                </span>
              </div>

            </form>
          </div>

          {/* User Bookings Tracker & Call info */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Direct Dial Call Card */}
            <div className="bg-gradient-to-br from-neutral-950 to-neutral-900 border border-neutral-850 rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-850/10 blur-xl rounded-full" />
              
              <h3 className="text-lg font-bold text-white uppercase tracking-tight flex items-center mb-3">
                <span className="w-2 h-2 rounded-full bg-red-500 mr-2.5 animate-ping" />
                Urgent Repairs Needed?
              </h3>
              
              <p className="text-sm text-neutral-400 font-light leading-relaxed">
                Skip the web form if you are facing critical issues (water leak, compressor off, defrost backup). Call us directly for high priority doorstep repair dispatch in Chawani.
              </p>

              <div className="mt-6 flex flex-col space-y-3">
                <a
                  href="tel:9850022033"
                  className="flex items-center justify-center space-x-3 py-3.5 px-4 rounded-xl bg-black border border-red-500/20 hover:border-red-500 text-red-500 font-black text-lg transition shadow-md shadow-red-950/20"
                >
                  <Phone className="w-5 h-4 fill-red-500/10 shrink-0" />
                  <span className="font-mono">9850022033</span>
                </a>
              </div>
            </div>

            {/* Simulated Live Bookings Tracker Dashboard */}
            <div id="bookings-list" className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-neutral-900 mb-4">
                <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider font-mono flex items-center">
                  <ListFilter className="w-4 h-4 text-red-500 mr-2" />
                  Active Service Tickets ({bookings.length})
                </h3>
              </div>

              {bookings.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-xs text-neutral-500 font-mono">No active service appointments recorded.</p>
                  <p className="text-[11px] text-neutral-600 font-mono mt-1">Submit your details to populate your live repair tracking pipeline.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 rounded-2xl bg-black border border-neutral-900 hover:border-neutral-800 transition"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] text-neutral-500 font-mono block">Ticket Code</span>
                          <span className="text-sm font-black text-white font-mono">{b.id}</span>
                        </div>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border tracking-wider uppercase font-mono ${getStatusColor(b.status)}`}>
                          {b.status.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="mt-3.5 space-y-2 text-xs border-t border-neutral-950 pt-3">
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Appliance:</span>
                          <span className="text-neutral-200 font-medium uppercase font-mono">{b.applianceType.replace('-', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Brand / Model:</span>
                          <span className="text-neutral-300 font-mono">{b.applianceModel}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Issue Solved:</span>
                          <span className="text-neutral-300 text-right max-w-[180px] break-words">{b.issueType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Visit Schedule:</span>
                          <span className="text-red-400 font-mono">{b.bookingDate} | {b.bookingTimeSlot.split(' ')[0]}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Labor Estimate:</span>
                          <span className="text-emerald-500 font-bold font-mono">{b.estimatedLaborCost || '₹350'}</span>
                        </div>
                        <div className="pt-2 border-t border-neutral-950 text-[11px] text-neutral-400 italic">
                          <span>📍 {b.address}</span>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          onClick={() => deleteBooking(b.id)}
                          className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-neutral-900 hover:bg-red-950/30 hover:text-red-500 text-neutral-400 text-xs transition border border-neutral-850 hover:border-red-900/30"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Cancel Order</span>
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
