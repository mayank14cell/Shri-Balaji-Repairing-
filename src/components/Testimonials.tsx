import React, { useState, useEffect } from 'react';
import { Star, MessageSquareCode, CheckSquare, Sparkles, User, MessageSquareText } from 'lucide-react';
import { MOCK_REVIEWS } from '../data';
import { Review } from '../types';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [author, setAuthor] = useState('');
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState('');
  const [appliance, setAppliance] = useState('Samsung Inverter Fridge');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('balaji_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(MOCK_REVIEWS);
      }
    } else {
      setReviews(MOCK_REVIEWS);
      localStorage.setItem('balaji_reviews', JSON.stringify(MOCK_REVIEWS));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');

    if (!author || !comment) {
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author,
      stars,
      comment,
      appliance,
      date: 'Today',
      verified: true
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('balaji_reviews', JSON.stringify(updated));

    // Reset Form
    setAuthor('');
    setComment('');
    setStars(5);
    setMsg('Thank you! Your feedback has been uploaded successfully.');
  };

  return (
    <section id="reviews" className="bg-black py-16 sm:py-24 border-t border-neutral-900 relative">
      <div className="absolute bottom-5 right-5 w-64 h-64 bg-red-950/5 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-red-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] font-mono">
            Client Appreciation
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
            Customer Testimonials
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 font-light max-w-xl mx-auto">
            Read real, verified doorstep feedback from homeowners and shops across Chawani, Chh. Sambhajinagar.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Reviews list grid list */}
          <div className="lg:col-span-8 space-y-6 max-h-[550px] overflow-y-auto pr-2 custom-scrollbar">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 bg-neutral-950 border border-neutral-900 rounded-2xl relative"
              >
                
                {/* Verified Tag */}
                {rev.verified && (
                  <span className="absolute top-6 right-6 inline-flex items-center text-[10px] font-bold text-red-500 bg-red-950/35 border border-red-900/40 px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                    ✓ Verified Customer
                  </span>
                )}

                <div className="flex items-center space-x-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.stars ? 'text-red-500 fill-red-500' : 'text-neutral-800'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-sm text-neutral-300 font-light leading-relaxed block italic mb-4">
                  "{rev.comment}"
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-900 text-xs">
                  <div>
                    <span className="text-white font-bold block">{rev.author}</span>
                    <span className="text-neutral-500 text-[10px] block mt-0.5 font-mono">Location: Chawani / Chh. Sambhajinagar</span>
                  </div>
                  <div className="text-right">
                    <span className="text-red-400 font-mono block font-semibold">{rev.appliance}</span>
                    <span className="text-neutral-600 text-[10px] block font-mono mt-0.5">{rev.date}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Send Feedback submission form */}
          <div className="lg:col-span-4 bg-neutral-950 border border-neutral-900 rounded-3xl p-6">
            
            <h3 className="text-lg font-bold text-white uppercase tracking-tight flex items-center mb-1 pb-3 border-b border-neutral-900 mb-5">
              <MessageSquareCode className="w-4.5 h-4.5 text-red-500 mr-2" /> Share Your Experience
            </h3>

            {msg && (
              <div className="mb-4 p-3.5 bg-emerald-950/50 text-emerald-400 border border-emerald-900 rounded-xl text-xs">
                {msg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-mono mb-1.5">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anand Sharma"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full bg-black border border-neutral-850 focus:border-red-650 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-mono mb-1.5">
                  Serviced Appliance
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Whirlpool Refrigerator"
                  value={appliance}
                  onChange={(e) => setAppliance(e.target.value)}
                  className="w-full bg-black border border-neutral-850 focus:border-red-650 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-mono mb-1.5">
                  Rating (Star scale)
                </label>
                <div className="flex items-center space-x-1 bg-black p-2 rounded-xl border border-neutral-850">
                  {Array.from({ length: 5 }).map((_, idx) => {
                    const val = idx + 1;
                    return (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setStars(val)}
                        className="p-1 focus:outline-none transition group"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            val <= stars ? 'text-red-500 fill-red-500' : 'text-neutral-800'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-mono mb-1.5">
                  Write Your Review
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell others how our technician did with your compressor, cooling, panel, or motor repairs..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-black border border-neutral-850 focus:border-red-650 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md shadow-red-600/10 cursor-pointer"
              >
                Publish Feedback
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
