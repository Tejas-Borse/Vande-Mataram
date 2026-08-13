import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { lyricsData } from '../data/lyricsData';
import ImageWithFallback from './ImageWithFallback';
import { ChevronRight, ExternalLink, Info, CheckCircle2, TrendingUp, Sparkles, BookOpen, Layers, Volume2, Play } from 'lucide-react';

export default function LyricExplorer({ onOpenSources }) {
  const [selectedId, setSelectedId] = useState(lyricsData[0].id);
  const [playingLineId, setPlayingLineId] = useState(null);

  const selectedItem = lyricsData.find(item => item.id === selectedId) || lyricsData[0];

  // Synthesize specific audio note for selected line
  const playLinePhrase = (word) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.25, ctx.currentTime);
      masterGain.connect(ctx.destination);

      // Play 3 melodic notes for line audio
      const freqs = [392.00, 440.00, 523.25, 493.88];
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = ctx.currentTime + i * 0.25;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.2, start + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(start);
        osc.stop(start + 0.35);
      });

      setPlayingLineId(word);
      setTimeout(() => setPlayingLineId(null), 1200);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section id="lyrics" className="py-20 bg-[#090d16] relative overflow-hidden border-t border-slate-900">
      {/* Background Gradient Mesh */}
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-saffron-500/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-saffron-500/10 border border-saffron-500/30 text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Interactive Split-Screen Experience</span>
          </div>
          <h2 className="font-classical text-3xl sm:text-5xl font-extrabold text-slate-100 mb-4 tracking-tight">
            VANDE MATARAM — <span className="saffron-gradient-text">Lyric & Modern Connection</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Click or scroll through each sacred line on the left to uncover its historical meaning and observe how the vision comes alive across modern India today.
          </p>
        </div>

        {/* Main Split-Screen Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE — VERTICAL LYRICS SELECTION LIST */}
          <div className="lg:col-span-4 glass-panel rounded-2xl p-4 sm:p-6 border border-slate-800/80 sticky top-24 max-h-[750px] overflow-y-auto space-y-2 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <Layers className="w-4 h-4 text-saffron-400" />
                <span>Verse Lines</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                {lyricsData.length} Stanzas
              </span>
            </div>

            {lyricsData.map((item, index) => {
              const isSelected = item.id === selectedId;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center justify-between cursor-pointer group ${
                    isSelected
                      ? 'bg-gradient-to-r from-saffron-500/20 via-saffron-500/10 to-slate-900 border border-saffron-500/50 shadow-lg shadow-saffron-500/10'
                      : 'bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/60 opacity-60 hover:opacity-100 backdrop-blur-sm'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-colors ${
                      isSelected ? 'bg-saffron-500 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                    }`}>
                      {index + 1}
                    </span>

                    <div>
                      <div className={`font-classical font-bold transition-all ${
                        isSelected 
                          ? 'text-2xl text-saffron-300 tracking-wide drop-shadow-sm scale-105 origin-left'
                          : 'text-lg text-slate-300 group-hover:text-slate-100 font-medium'
                      }`}>
                        {item.word}
                      </div>
                      <div className="font-sanskrit text-xs text-slate-400 mt-0.5">
                        {item.devanagari}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playLinePhrase(item.word);
                      }}
                      className={`p-1.5 rounded-full transition-colors ${
                        playingLineId === item.word 
                          ? 'bg-saffron-500 text-white animate-bounce' 
                          : 'bg-slate-800/80 hover:bg-saffron-500/30 text-saffron-400'
                      }`}
                      title="Play Line Pronunciation Audio"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <ChevronRight className={`w-5 h-5 transition-all ${
                      isSelected ? 'text-saffron-400 translate-x-1' : 'text-slate-600 opacity-0 group-hover:opacity-100'
                    }`} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT SIDE — MEANING + INDIA TODAY CONTENT */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Word Banner & Meaning Card */}
                <div className="glass-panel-glow rounded-2xl p-6 sm:p-8 border border-saffron-500/30 relative overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6 mb-6">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-sanskrit text-2xl sm:text-3xl text-saffron-400 font-semibold">
                          {selectedItem.devanagari}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono uppercase tracking-wider border border-slate-700">
                          {selectedItem.theme}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <h3 className="font-classical text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
                          {selectedItem.word}
                        </h3>
                        <button
                          onClick={() => playLinePhrase(selectedItem.word)}
                          className="p-2 rounded-full bg-saffron-500/20 hover:bg-saffron-500 text-saffron-300 hover:text-white border border-saffron-500/40 transition-all shadow-md"
                          title="Listen to Sanskrit Lyric Audio"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-slate-400 text-xs sm:text-sm font-medium mt-1">
                        "{selectedItem.subtitle}"
                      </p>
                    </div>

                    <button
                      onClick={onOpenSources}
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-saffron-500/10 hover:bg-saffron-500/20 text-saffron-300 border border-saffron-500/30 text-xs font-bold transition-colors self-start sm:self-center"
                    >
                      <span>Verification Sources</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Meaning & Historical Context */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center space-x-2 text-xs font-bold uppercase text-saffron-400 tracking-wider mb-2">
                        <Sparkles className="w-4 h-4" />
                        <span>Sanskrit Meaning</span>
                      </div>
                      <p className="text-slate-200 text-sm sm:text-base font-medium leading-relaxed">
                        "{selectedItem.meaning}"
                      </p>
                    </div>

                    <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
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

                {/* Visual Image Showcase with ImageWithFallback */}
                <div className="relative rounded-2xl overflow-hidden glass-panel border border-slate-800 group h-64 sm:h-80 shadow-2xl">
                  <ImageWithFallback
                    src={selectedItem.image}
                    alt={selectedItem.word}
                    caption={selectedItem.imageCaption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent opacity-90 pointer-events-none"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200 bg-slate-950/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-800/80">
                    <span className="font-medium">{selectedItem.imageCaption}</span>
                    <span className="text-[10px] uppercase font-mono text-saffron-400 bg-saffron-500/10 px-2 py-0.5 rounded border border-saffron-500/20">
                      Modern Visual
                    </span>
                  </div>
                </div>

                {/* India Today Overview & Pillars */}
                <div className="glass-panel rounded-2xl p-6 border border-slate-800/80 space-y-6">
                  <div>
                    <div className="flex items-center space-x-2 text-xs font-bold uppercase text-emerald-400 tracking-wider mb-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>How It Relates to India Today</span>
                    </div>
                    <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-medium">
                      {selectedItem.indiaTodayOverview}
                    </p>
                  </div>

                  {/* 4 Feature Pillars */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedItem.pillars.map((pillar, idx) => (
                      <div key={idx} className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 hover:border-saffron-500/40 transition-colors">
                        <div className="flex items-center justify-between mb-1.5">
                          <h4 className="font-bold text-sm text-slate-100 flex items-center space-x-2">
                            <CheckCircle2 className="w-4 h-4 text-saffron-400 shrink-0" />
                            <span>{pillar.title}</span>
                          </h4>
                          <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                            {pillar.stat}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed pl-6">
                          {pillar.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Live Statistics Cards */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">
                      Key Verification Metrics
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {selectedItem.statistics.map((stat, idx) => (
                        <div key={idx} className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-center">
                          <div className="font-classical text-xl sm:text-2xl font-extrabold text-saffron-400">
                            {stat.value}
                          </div>
                          <div className="text-xs font-medium text-slate-300 mt-0.5">
                            {stat.label}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono mt-1 truncate" title={stat.source}>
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
