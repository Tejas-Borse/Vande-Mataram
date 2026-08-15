import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { lyricsData } from '../data/lyricsData';
import ImageWithFallback from './ImageWithFallback';
import {
  ChevronRight, ExternalLink, Info, CheckCircle2, TrendingUp, Sparkles,
  BookOpen, Layers, Search, Filter, ShieldCheck, FileText, Award
} from 'lucide-react';

export default function LyricExplorer({ onOpenSources }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(lyricsData[0].id);

  // Filter lyrics based on active tab and search query
  const filteredLyrics = useMemo(() => {
    return lyricsData.filter(item => {
      // Tab filter
      let matchesTab = true;
      if (activeTab === 'official') {
        matchesTab = item.isOfficial;
      } else if (activeTab !== 'all') {
        matchesTab = item.stanza === parseInt(activeTab, 10);
      }

      // Search filter
      const matchesSearch =
        item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.devanagari.includes(searchQuery) ||
        item.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.theme.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  // Handle selected item fallback
  const selectedItem = useMemo(() => {
    const found = lyricsData.find(item => item.id === selectedId);
    if (found && filteredLyrics.some(i => i.id === selectedId)) {
      return found;
    }
    return filteredLyrics[0] || lyricsData[0];
  }, [selectedId, filteredLyrics]);

  return (
    <section id="lyrics" className="py-20 bg-[#090d16] relative overflow-hidden border-t border-slate-900">
      {/* Background Glows */}
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-saffron-500/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-saffron-500/10 border border-saffron-500/30 text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Complete 6 Stanzas — Word-by-Word Breakdown</span>
          </div>
          <h2 className="font-classical text-3xl sm:text-5xl font-extrabold text-slate-100 mb-4 tracking-tight">
            VANDE MATARAM — <span className="saffron-gradient-text">Lyric & Modern Connection</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Explore all 6 stanzas composed by Bankim Chandra Chattopadhyay in the 1870s. Each entry connects original Sanskrit meanings with verified, contemporary data showing how the vision lives across modern India today.
          </p>
        </div>

        {/* Source Text & Official Status Info Banner */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 mb-10 max-w-5xl mx-auto text-xs sm:text-sm text-slate-300 leading-relaxed grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start space-x-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80">
            <FileText className="w-5 h-5 text-saffron-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-100 block mb-0.5">Source Text</span>
              Bankim Chandra Chattopadhyay (1870s), published in novel <em>Anandamath</em> (1882).
            </div>
          </div>

          <div className="flex items-start space-x-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80">
            <BookOpen className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-100 block mb-0.5">Reference Translation</span>
              Sri Aurobindo Ghose's literal English translation (<em>Karmayogin</em>, 20 Nov 1909).
            </div>
          </div>

          <div className="flex items-start space-x-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80">
            <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-100 block mb-0.5">Official National Song</span>
              <strong>Stanzas 1 & 2</strong> carry official National Song status (Constituent Assembly Res. 24 Jan 1950).
            </div>
          </div>
        </div>

        {/* Stanza Selector Tabs & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Tabs */}
          <div className="flex items-center space-x-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {[
              { id: 'all', label: 'All 6 Stanzas (30)' },
              { id: 'official', label: 'Official Song (Stanzas 1-2)' },
              { id: '1', label: 'Stanza 1' },
              { id: '2', label: 'Stanza 2' },
              { id: '3', label: 'Stanza 3' },
              { id: '4', label: 'Stanza 4' },
              { id: '5', label: 'Stanza 5' },
              { id: '6', label: 'Stanza 6' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  const firstMatching = lyricsData.find(item => {
                    if (tab.id === 'official') return item.isOfficial;
                    if (tab.id !== 'all') return item.stanza === parseInt(tab.id, 10);
                    return true;
                  });
                  if (firstMatching) setSelectedId(firstMatching.id);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${activeTab === tab.id
                    ? 'bg-gradient-to-r from-saffron-500 to-amber-500 text-white shadow-lg shadow-saffron-500/20'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search verse or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-saffron-500/60 placeholder-slate-500"
            />
          </div>
        </div>

        {/* Main Split-Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT SIDE — VERTICAL VERSE SELECTION LIST */}
          <div className="lg:col-span-4 glass-panel rounded-2xl p-4 sm:p-5 border border-slate-800/80 sticky top-24 max-h-[750px] overflow-y-auto space-y-2 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <Layers className="w-4 h-4 text-saffron-400" />
                <span>Verse Lines</span>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-saffron-400 font-mono font-semibold">
                {filteredLyrics.length} Items
              </span>
            </div>

            {filteredLyrics.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs">
                No verses match your search query.
              </div>
            ) : (
              filteredLyrics.map((item, index) => {
                const isSelected = item.id === selectedItem.id;
                return (
                  <motion.div
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-left p-3.5 rounded-xl transition-all duration-300 flex items-center justify-between cursor-pointer group ${isSelected
                        ? 'bg-gradient-to-r from-saffron-500/20 via-saffron-500/10 to-slate-900 border border-saffron-500/50 shadow-lg shadow-saffron-500/10'
                        : 'bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/60 opacity-70 hover:opacity-100'
                      }`}
                  >
                    <div className="flex items-center space-x-3 min-w-0 pr-2">
                      <span className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-mono font-bold transition-colors ${isSelected ? 'bg-saffron-500 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                        }`}>
                        {index + 1}
                      </span>

                      <div className="min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className={`font-classical font-bold truncate transition-all ${isSelected
                              ? 'text-lg text-saffron-300 tracking-wide drop-shadow-sm'
                              : 'text-sm text-slate-200 group-hover:text-slate-100 font-medium'
                            }`}>
                            {item.word}
                          </span>
                          {item.isOfficial && (
                            <span className="shrink-0 text-[10px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-semibold" title="Official National Song Stanza">
                              Official
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 mt-0.5">
                          <span className="font-sanskrit text-xs text-saffron-400/90 font-medium">
                            {item.devanagari}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            • Stanza {item.stanza}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5 shrink-0">
                      <ChevronRight className={`w-4 h-4 transition-all ${isSelected ? 'text-saffron-400 translate-x-1' : 'text-slate-600 opacity-0 group-hover:opacity-100'
                        }`} />
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* RIGHT SIDE — DETAILED BREAKDOWN & MODERN INDIA CONNECTION */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                {/* Banner Card */}
                <div className="glass-panel-glow rounded-2xl p-6 sm:p-7 border border-saffron-500/30 relative overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5 mb-5">
                    <div>
                      <div className="flex items-center flex-wrap gap-2 mb-2">
                        <span className="font-sanskrit text-2xl sm:text-3xl text-saffron-400 font-semibold">
                          {selectedItem.devanagari}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-saffron-500/10 text-saffron-300 text-xs font-mono uppercase tracking-wider border border-saffron-500/30 font-bold">
                          Stanza {selectedItem.stanza}
                        </span>
                        {selectedItem.isOfficial ? (
                          <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/40 flex items-center space-x-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                            <span>Official National Song</span>
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-400 text-xs font-mono border border-slate-700">
                            Anandamath Text
                          </span>
                        )}
                      </div>

                      <h3 className="font-classical text-2xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
                        {selectedItem.word}
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm font-medium mt-1">
                        Theme: <span className="text-slate-200">{selectedItem.theme}</span>
                      </p>
                    </div>

                    <button
                      onClick={onOpenSources}
                      className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-saffron-500/10 hover:bg-saffron-500/20 text-saffron-300 border border-saffron-500/30 text-xs font-bold transition-colors self-start sm:self-center shrink-0"
                    >
                      <span>Verify Sources</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Sanskrit Meaning & Historical Context */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center space-x-2 text-xs font-bold uppercase text-saffron-400 tracking-wider mb-2">
                        <Sparkles className="w-4 h-4" />
                        <span>Sanskrit Meaning</span>
                      </div>
                      <p className="text-slate-100 text-sm sm:text-base font-medium leading-relaxed">
                        "{selectedItem.meaning}"
                      </p>
                    </div>

                    <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center space-x-2 text-xs font-bold uppercase text-emerald-400 tracking-wider mb-2">
                        <Info className="w-4 h-4" />
                        <span>Historical Context (1870s)</span>
                      </div>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {selectedItem.historicalContext}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visual Image Showcase */}
                <div className="relative rounded-2xl overflow-hidden glass-panel border border-slate-800 group h-60 sm:h-72 shadow-2xl">
                  <ImageWithFallback
                    src={selectedItem.image}
                    alt={selectedItem.word}
                    caption={selectedItem.imageCaption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent opacity-90 pointer-events-none"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200 bg-slate-950/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-800/80">
                    <span className="font-medium truncate mr-2">{selectedItem.imageCaption}</span>
                    <span className="text-[10px] uppercase font-mono text-saffron-400 bg-saffron-500/10 px-2 py-0.5 rounded border border-saffron-500/20 shrink-0">
                      Modern Visual
                    </span>
                  </div>
                </div>

                {/* How It Relates to India Today */}
                <div className="glass-panel rounded-2xl p-6 border border-slate-800/80 space-y-6">
                  <div>
                    <div className="flex items-center space-x-2 text-xs font-bold uppercase text-emerald-400 tracking-wider mb-2">
                      <TrendingUp className="w-4.5 h-4.5 text-emerald-400" />
                      <span className="text-sm font-extrabold text-emerald-400">🇮🇳 How It Relates to India Today</span>
                    </div>
                    <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium bg-slate-900/60 p-4.5 rounded-xl border border-slate-800/90">
                      {selectedItem.indiaTodayOverview}
                    </p>
                  </div>

                  {/* 4 Feature Pillars */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">
                      Key Pillars & Progress Indicators
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {selectedItem.pillars.map((pillar, idx) => (
                        <div key={idx} className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 hover:border-saffron-500/40 transition-colors">
                          <div className="flex items-center justify-between mb-1.5">
                            <h4 className="font-bold text-xs sm:text-sm text-slate-100 flex items-center space-x-2">
                              <CheckCircle2 className="w-4 h-4 text-saffron-400 shrink-0" />
                              <span>{pillar.title}</span>
                            </h4>
                            <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded shrink-0 ml-1">
                              {pillar.stat}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed pl-6">
                            {pillar.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verification Statistics Cards */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">
                      Verified Data Points & Sources
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {selectedItem.statistics.map((stat, idx) => (
                        <div key={idx} className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-center">
                          <div className="font-classical text-lg sm:text-xl font-extrabold text-saffron-400">
                            {stat.value}
                          </div>
                          <div className="text-xs font-medium text-slate-200 mt-0.5 truncate">
                            {stat.label}
                          </div>
                          <div className="text-[10px] text-slate-500 font-mono mt-1 truncate" title={stat.source}>
                            {stat.source}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
