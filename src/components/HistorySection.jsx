import React from 'react';
import { motion } from 'framer-motion';
import { historyTimeline } from '../data/historyData';
import { History, BookOpen, Feather, Award, Flag, Sparkles } from 'lucide-react';

export default function HistorySection() {
  return (
    <section id="history" className="py-20 bg-[#090d16] relative overflow-hidden border-t border-slate-900">
      {/* Background Mesh */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-saffron-500/10 border border-saffron-500/30 text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Feather className="w-3.5 h-3.5" />
            <span>Literary & National Legacy</span>
          </div>
          <h2 className="font-classical text-3xl sm:text-5xl font-extrabold text-slate-100 mb-4 tracking-tight">
            THE HISTORICAL JOURNEY OF <span className="saffron-gradient-text">VANDE MATARAM</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From Bankim Chandra's pen in the 1870s to Rabindranath Tagore's composition in 1896 and constitutional adoption in 1950.
          </p>
        </div>

        {/* Highlighted Author Profile Card */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-saffron-500/30 mb-16 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-saffron-500 via-amber-400 to-indiaGreen-500 shadow-xl mb-4">
                <img
                  src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=400&auto=format&fit=crop"
                  alt="Bankim Chandra Chattopadhyay Tribute"
                  className="w-full h-full object-cover rounded-full filter sepia brightness-90"
                />
              </div>
              <h3 className="font-classical text-xl font-bold text-slate-100">
                Bankim Chandra Chattopadhyay
              </h3>
              <p className="text-xs text-saffron-400 font-mono mt-1">1838 – 1894 • Literary Titan of India</p>
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-saffron-500/10 text-saffron-300 text-xs font-semibold uppercase tracking-wider border border-saffron-500/20">
                Author & Visionary
              </div>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                Bankim Chandra Chattopadhyay composed Vande Mataram in the 1870s in Chinsurah, Bengal. He envisioned the Motherland not merely as land, but as an empowering maternal force combining beauty, agricultural abundance, water, and invincibility.
              </p>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 italic leading-relaxed">
                "Vande Mataram was not just a song; it was the spiritual mantra that ignited the fire of Indian nationalism and transformed millions of fragmented voices into a unified anthem of freedom."
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-32 space-y-12">
          {historyTimeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 sm:pl-10 group"
            >
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#090d16] border-2 border-saffron-500 group-hover:bg-saffron-500 transition-colors shadow-lg shadow-saffron-500/50"></div>

              {/* Year Label (Absolute on larger screens) */}
              <div className="sm:absolute sm:-left-32 sm:top-1 font-classical font-extrabold text-saffron-400 text-lg sm:text-right sm:w-24 mb-2 sm:mb-0">
                {item.year}
              </div>

              {/* Event Card */}
              <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-saffron-500/40 transition-all shadow-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded bg-saffron-500/10 text-saffron-300 text-[10px] font-mono font-bold uppercase tracking-wider border border-saffron-500/20">
                    {item.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">{item.location}</span>
                </div>

                <h3 className="font-classical text-xl font-bold text-slate-100 mb-2">
                  {item.title}
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-3">
                  {item.description}
                </p>

                <div className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg inline-block border border-emerald-500/20">
                  Impact: {item.significance}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
