import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { thenVsNowData } from '../data/thenVsNowData';
import { History, ArrowRightLeft, ArrowRight, Check, Sparkles, ShieldAlert, TrendingUp } from 'lucide-react';

export default function ThenVsNow() {
  const [activeTab, setActiveTab] = useState(thenVsNowData[0].id);

  const activeItem = thenVsNowData.find(item => item.id === activeTab) || thenVsNowData[0];

  return (
    <section id="then-vs-now" className="py-20 bg-[#0b0f19] relative overflow-hidden border-t border-slate-900">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-saffron-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-slate-900 border border-saffron-500/30 text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <History className="w-3.5 h-3.5" />
            <span>Interactive Historical Progress</span>
          </div>
          <h2 className="font-classical text-3xl sm:text-5xl font-extrabold text-slate-100 mb-4 tracking-tight">
            INDIA THEN <span className="text-saffron-400 font-sans">→</span> <span className="green-gradient-text">INDIA NOW</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Compare the era when Vande Mataram became the anthem of resistance with present-day India’s transformations across vital sectors.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {thenVsNowData.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 border ${
                  isActive
                    ? 'bg-saffron-500 text-white border-saffron-400 shadow-lg shadow-saffron-500/25 scale-105'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {item.category}
              </button>
            );
          })}
        </div>

        {/* Main Comparison Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
          >
            {/* THEN CARD */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-amber-500/20 relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full pointer-events-none"></div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">
                    HISTORICAL PERIOD ({activeItem.then.year})
                  </span>
                  <ShieldAlert className="w-5 h-5 text-amber-400" />
                </div>

                <h3 className="font-classical text-2xl font-bold text-slate-100 mb-3">
                  {activeItem.then.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {activeItem.then.description}
                </p>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 uppercase font-mono mb-1">
                  {activeItem.then.statLabel}
                </div>
                <div className="font-classical text-2xl sm:text-3xl font-extrabold text-amber-400">
                  {activeItem.then.statValue}
                </div>
                <div className="mt-2 text-xs text-amber-300/80 font-medium inline-block bg-amber-500/10 px-2 py-0.5 rounded">
                  {activeItem.then.highlight}
                </div>
              </div>
            </div>

            {/* NOW CARD */}
            <div className="glass-panel-glow rounded-2xl p-6 sm:p-8 border border-emerald-500/30 relative overflow-hidden flex flex-col justify-between shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full pointer-events-none"></div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30 flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>TODAY'S ERA ({activeItem.now.year})</span>
                  </span>
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                </div>

                <h3 className="font-classical text-2xl font-bold text-slate-100 mb-3">
                  {activeItem.now.title}
                </h3>

                <p className="text-slate-200 text-sm leading-relaxed mb-6 font-medium">
                  {activeItem.now.description}
                </p>
              </div>

              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 uppercase font-mono mb-1">
                  {activeItem.now.statLabel}
                </div>
                <div className="font-classical text-2xl sm:text-3xl font-extrabold text-emerald-400">
                  {activeItem.now.statValue}
                </div>
                <div className="mt-2 text-xs text-emerald-300 font-semibold inline-block bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/30">
                  {activeItem.now.highlight}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Verification Source Citation */}
        <div className="mt-8 text-center text-xs text-slate-400 font-mono">
          <span>Source & Verification Data: </span>
          <span className="text-slate-300 font-semibold">{activeItem.sources}</span>
        </div>
      </div>
    </section>
  );
}
