import React from 'react';
import { motion } from 'framer-motion';
import ImageWithFallback from './ImageWithFallback';
import { ArrowRight, Compass, Sparkles, ShieldCheck, Waves, Sun, Rocket } from 'lucide-react';

export default function Hero({ onExploreClick }) {
  const quickMetrics = [
    { icon: Waves, title: "140M+", desc: "Tap Water Homes" },
    { icon: Sun, title: "191 GW", desc: "Clean Power" },
    { icon: Rocket, title: "1st Nation", desc: "Moon South Pole" },
    { icon: ShieldCheck, title: "46%", desc: "Global Digital Payments" }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#090d16]">
      {/* Dynamic Background Image Layer with Parallax Overlay */}
      <div className="absolute inset-0 z-0 opacity-25 scale-105 transition-transform duration-1000">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80"
          alt="Sacred Indian Landscape"
          caption="Sacred Indian Landscape"
          className="w-full h-full object-cover object-center filter brightness-90 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/75 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-transparent to-[#090d16]"></div>
      </div>

      {/* Tricolor Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-saffron-500/15 rounded-full filter blur-[120px] pointer-events-none animate-ambient"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indiaGreen-500/15 rounded-full filter blur-[120px] pointer-events-none animate-ambient" style={{ animationDelay: '4s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-ashokaBlue-500/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-saffron-500/30 text-saffron-300 text-xs sm:text-sm font-semibold tracking-wide mb-6 shadow-xl shadow-saffron-500/10"
        >
          <span className="text-base">🇮🇳</span>
          <span>AN INTERACTIVE DIGITAL EXHIBITION</span>
          <Sparkles className="w-4 h-4 text-amber-400" />
        </motion.div>

        {/* Main Sanskrit Anthem Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-classical text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-slate-100 tracking-tight leading-tight mb-4 drop-shadow-2xl"
        >
          VANDE <span className="saffron-gradient-text">MATARAM</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-classical text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300 tracking-wider mb-6"
        >
          From the Words of the Past to the <span className="text-emerald-400">India of Today</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed mb-10 font-normal"
        >
          Explore how Bankim Chandra Chattopadhyay’s iconic lyrics embody present-day India’s triumphs across rivers, agriculture, technology, space exploration, biodiversity, and cultural unity.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 mb-16"
        >
          <a
            href="#lyrics"
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white font-bold text-base shadow-xl shadow-saffron-500/25 hover:shadow-saffron-500/40 transition-all flex items-center justify-center space-x-3 group"
          >
            <span>Explore Vande Mataram</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#then-vs-now"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 font-semibold text-base transition-all flex items-center justify-center space-x-2.5 backdrop-blur-md"
          >
            <Compass className="w-5 h-5 text-saffron-400" />
            <span>Begin Journey</span>
          </a>
        </motion.div>

        {/* Quick Stats Ticker */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 rounded-2xl glass-panel border border-slate-800/80"
        >
          {quickMetrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center space-x-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="p-2.5 rounded-lg bg-saffron-500/10 text-saffron-400">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-extrabold text-slate-100">{item.title}</div>
                  <div className="text-[11px] text-slate-400">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
