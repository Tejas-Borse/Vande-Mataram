import React from 'react';
import { Heart, FileText, Sparkles, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenSources }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060911] border-t border-slate-900 pt-16 pb-12 relative overflow-hidden">
      {/* Top Tricolor Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron-500 via-white to-indiaGreen-500 opacity-80"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Quote Container */}
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-10 border border-saffron-500/30 max-w-3xl mx-auto mb-12 shadow-2xl relative">
          <Sparkles className="w-8 h-8 text-saffron-400 absolute top-4 left-4 opacity-40" />
          <blockquote className="font-classical text-xl sm:text-2xl font-bold text-slate-100 italic leading-relaxed mb-4">
            “Vande Mataram is not only a song from history — it is an invitation to see, understand and appreciate the India that exists today.”
          </blockquote>
          <div className="text-xs font-mono font-bold text-saffron-400 uppercase tracking-widest">
            — Digital Exhibition Motto
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-8">
          <a href="#lyrics" className="hover:text-saffron-400 transition-colors">Lyrics & Meaning</a>
          <a href="#then-vs-now" className="hover:text-saffron-400 transition-colors">Then vs Now</a>
          <a href="#india-map" className="hover:text-saffron-400 transition-colors">Interactive Map</a>
          <a href="#india-numbers" className="hover:text-saffron-400 transition-colors">India in Numbers</a>
          <a href="#history" className="hover:text-saffron-400 transition-colors">History</a>
          <a href="#quiz" className="hover:text-saffron-400 transition-colors">Quiz</a>
          <button onClick={onOpenSources} className="hover:text-saffron-400 transition-colors text-saffron-300 font-bold flex items-center space-x-1">
            <FileText className="w-3.5 h-3.5" />
            <span>Sources Registry</span>
          </button>
        </div>

        {/* Copyright & Tribute */}
        <div className="text-xs text-slate-400 font-mono space-y-2 border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center space-x-1">
            <span>Crafted as a Tribute to the Spirit of India 🇮🇳</span>
          </div>

          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <span>Official Government Data Sourced</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
