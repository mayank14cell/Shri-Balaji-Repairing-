import { useState } from 'react';
import { TROUBLESHOOTING_BASE } from '../data';
import { TroubleshootIssue } from '../types';
import { HelpCircle, Sparkles, CheckSquare, Wrench, ShieldAlert } from 'lucide-react';

export default function Troubleshooter() {
  const [selectedCategory, setSelectedCategory] = useState<'refrigerator' | 'microwave' | 'washing-machine'>('refrigerator');
  const [selectedIssueId, setSelectedIssueId] = useState<string>('t1');

  const filteredIssues = TROUBLESHOOTING_BASE.filter(issue => issue.category === selectedCategory);
  
  const currentIssue = filteredIssues.find(issue => issue.id === selectedIssueId) || filteredIssues[0];

  const handleCategoryChange = (category: 'refrigerator' | 'microwave' | 'washing-machine') => {
    setSelectedCategory(category);
    const firstOfCat = TROUBLESHOOTING_BASE.find(issue => issue.category === category);
    if (firstOfCat) {
      setSelectedIssueId(firstOfCat.id);
    }
  };

  return (
    <section id="diagnostics" className="bg-black py-16 sm:py-24 border-t border-neutral-900 relative">
      <div className="absolute top-10 left-10 w-80 h-80 bg-red-950/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-red-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] font-mono">
            Interactive Assistance
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
            Appliance Troubleshooter
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 font-light max-w-2xl mx-auto">
            Not sure what is wrong? Select your appliance type and symptom below to get an instant explanation and transparent repair labor estimation.
          </p>
        </div>

        {/* Action layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Menu Selection Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            
            {/* Appliance Select Segment buttons */}
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 space-y-3">
              <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-widest font-mono block mb-2">
                Step 1: Choose Appliance
              </span>
              
              <button
                onClick={() => handleCategoryChange('refrigerator')}
                className={`w-full text-left p-4 rounded-xl border text-sm font-bold uppercase tracking-tight transition duration-200 ${
                  selectedCategory === 'refrigerator'
                    ? 'bg-red-950/40 text-red-500 border-red-900'
                    : 'bg-black text-neutral-400 border-neutral-900 hover:text-white hover:bg-neutral-900'
                }`}
              >
                ❄️ Refrigerator Repairing
              </button>

              <button
                onClick={() => handleCategoryChange('microwave')}
                className={`w-full text-left p-4 rounded-xl border text-sm font-bold uppercase tracking-tight transition duration-200 ${
                  selectedCategory === 'microwave'
                    ? 'bg-red-950/40 text-red-500 border-red-900'
                    : 'bg-black text-neutral-400 border-neutral-900 hover:text-white hover:bg-neutral-900'
                }`}
              >
                🔥 Microwave Repairing
              </button>

              <button
                onClick={() => handleCategoryChange('washing-machine')}
                className={`w-full text-left p-4 rounded-xl border text-sm font-bold uppercase tracking-tight transition duration-200 ${
                  selectedCategory === 'washing-machine'
                    ? 'bg-red-950/40 text-red-500 border-red-900'
                    : 'bg-black text-neutral-400 border-neutral-900 hover:text-white hover:bg-neutral-900'
                }`}
              >
                🌀 Washing Machine Repairing
              </button>
            </div>

            {/* List of Symptoms associated */}
            <div className="mt-6 bg-neutral-950 border border-neutral-900 rounded-3xl p-6 flex-1">
              <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-widest font-mono block mb-4">
                Step 2: Select Observed Symptom
              </span>
              
              <div className="space-y-3.5">
                {filteredIssues.map((issue) => (
                  <button
                    key={issue.id}
                    onClick={() => setSelectedIssueId(issue.id)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs font-semibold leading-snug transition duration-200 flex items-start space-x-2.5 ${
                      selectedIssueId === issue.id
                        ? 'bg-neutral-900 text-white border-neutral-800'
                        : 'bg-black text-neutral-400 border-neutral-960 hover:text-neutral-200 hover:bg-neutral-950'
                    }`}
                  >
                    <HelpCircle className={`w-4 h-4 mt-0.5 shrink-0 ${selectedIssueId === issue.id ? 'text-red-500' : 'text-neutral-600'}`} />
                    <span>{issue.issue}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Diagnosis & Recommendations Column */}
          <div className="lg:col-span-8">
            {currentIssue && (
              <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between">
                
                <div>
                  {/* Selected Issue Label Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-900 mb-6">
                    <span className="text-xs font-semibold text-neutral-500 font-mono uppercase tracking-wider">
                      Diagnosis Sheet
                    </span>
                    <span className="text-[10px] font-bold text-red-500 bg-red-950/40 border border-red-900/40 px-2.5 py-1 rounded-md uppercase font-mono">
                      Category: {currentIssue.category.replace('-', ' ')}
                    </span>
                  </div>

                  {/* Core symptom display */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-tight">
                    "{currentIssue.issue}"
                  </h3>

                  {/* Key symptoms checklist block */}
                  <div className="mt-6">
                    <h4 className="text-xs font-bold text-neutral-300 font-mono uppercase tracking-wider mb-2">
                      Key Indicators & Symptoms:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentIssue.symptoms.map((symptom, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-black border border-neutral-900 rounded-lg text-xs text-neutral-300 font-medium font-mono"
                        >
                          ● {symptom}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Possible root causes */}
                  <div className="mt-6 space-y-2">
                    <h4 className="text-xs font-bold text-neutral-300 font-mono uppercase tracking-wider">
                      Typical Technical Cause:
                    </h4>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed bg-black p-4 rounded-xl border border-neutral-900">
                      {currentIssue.possibleCause}
                    </p>
                  </div>

                  {/* Remediation check step */}
                  <div className="mt-6 space-y-2">
                    <h4 className="text-xs font-bold text-red-400 font-mono uppercase tracking-wider flex items-center">
                      <ShieldAlert className="w-4 h-4 mr-1.5" /> What you can do first:
                    </h4>
                    <p className="text-sm text-neutral-300 font-light leading-relaxed">
                      {currentIssue.recommendation}
                    </p>
                  </div>
                </div>

                {/* Labor estimate block */}
                <div className="mt-8 pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 bg-gradient-to-r from-neutral-900 to-black/40 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 p-6 sm:p-8 rounded-b-3xl border-t border-neutral-900">
                  <div>
                    <span className="text-xs text-neutral-400 font-semibold block font-mono uppercase tracking-wider">
                      Standard Repair Labor Cost
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-emerald-500 font-mono block mt-1">
                      {currentIssue.estimatedLabor}
                    </span>
                    <span className="text-[10px] text-neutral-500 font-mono block mt-1">
                      (Excludes replacement spare part pricing if parts must be changed)
                    </span>
                  </div>

                  <div className="shrink-0 flex gap-2">
                    <button
                      onClick={() => {
                        const el = document.getElementById('booking');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex items-center justify-center space-x-1.5 px-5 py-3 rounded-xl bg-red-650 hover:bg-red-550 text-white font-bold text-sm shadow-md shadow-red-600/10"
                    >
                      <Wrench className="w-4 h-4" />
                      <span>Book Service Now</span>
                    </button>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
