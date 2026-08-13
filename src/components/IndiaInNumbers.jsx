import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { statsCategories, statsData } from '../data/statsData';
import { BarChart2, Search, ExternalLink, ShieldCheck, TrendingUp, Calendar } from 'lucide-react';

export default function IndiaInNumbers({ onOpenSources }) {
  const [selectedCat, setSelectedCat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStats = statsData.filter(item => {
    const matchesCat = selectedCat === "all" || item.category === selectedCat;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="india-numbers" className="py-20 bg-[#0b0f19] relative overflow-hidden border-t border-slate-900">
      {/* Background Orbs */}
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indiaGreen-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-slate-900 border border-saffron-500/30 text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Factual Verification Dashboard</span>
          </div>
          <h2 className="font-classical text-3xl sm:text-5xl font-extrabold text-slate-100 mb-4 tracking-tight">
            INDIA IN <span className="green-gradient-text">NUMBERS</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Real-time verified metrics reflecting India's growth across economy, renewable energy, space exploration, digital infrastructure, and human development.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            {statsCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  selectedCat === cat.id
                    ? 'bg-saffron-500 text-white border-saffron-400 shadow-md shadow-saffron-500/20'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search metrics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/90 border border-slate-800 rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-saffron-500 transition-colors placeholder:text-slate-600"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredStats.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-saffron-500/40 transition-all flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-saffron-400 font-bold uppercase tracking-wider bg-saffron-500/10 px-2.5 py-0.5 rounded border border-saffron-500/20">
                      {item.change}
                    </span>
                    <div className="flex items-center space-x-1 text-[10px] font-mono text-slate-500">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{item.date}</span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-300 mb-2 group-hover:text-slate-100 transition-colors">
                    {item.title}
                  </h3>

                  <div className="flex items-baseline space-x-1.5 my-3">
                    {item.prefix && (
                      <span className="font-classical text-2xl font-bold text-saffron-400">
                        {item.prefix}
                      </span>
                    )}
                    <span className="font-classical text-4xl sm:text-5xl font-black text-slate-100 tracking-tight">
                      {item.value}
                    </span>
                    <span className="text-sm font-semibold text-slate-400">
                      {item.unit}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Source Footnote */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span className="truncate max-w-[200px]" title={item.source}>
                    Source: {item.source}
                  </span>
                  <button
                    onClick={onOpenSources}
                    className="text-saffron-400 hover:text-saffron-300 flex items-center space-x-1 ml-2 shrink-0 font-semibold"
                  >
                    <span>Cite</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredStats.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm font-mono">
            No statistics found matching your search term.
          </div>
        )}
      </div>
    </section>
  );
}
