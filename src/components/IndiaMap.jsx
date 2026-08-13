import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mapData } from '../data/mapData';
import { MapPin, Droplets, Wheat, Trees, Cpu, Landmark, Award, Sparkles, Navigation } from 'lucide-react';

export default function IndiaMap() {
  const [selectedStateCode, setSelectedStateCode] = useState("WB"); // Default to West Bengal (Origin of Vande Mataram)

  const stateKeys = Object.keys(mapData);
  const activeState = mapData[selectedStateCode] || mapData["WB"];

  return (
    <section id="india-map" className="py-20 bg-[#090d16] relative overflow-hidden border-t border-slate-900">
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-saffron-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-saffron-500/10 border border-saffron-500/30 text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Regional Heritage & Modern Progress</span>
          </div>
          <h2 className="font-classical text-3xl sm:text-5xl font-extrabold text-slate-100 mb-4 tracking-tight">
            INTERACTIVE <span className="saffron-gradient-text">INDIA MAP</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Select states across India to discover how each region embodies the themes of Vande Mataram — from river networks to agritech, forests, tech hubs, and cultural monuments.
          </p>
        </div>

        {/* State Selector Buttons Grid */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {stateKeys.map((code) => {
            const isSelected = code === selectedStateCode;
            const item = mapData[code];
            return (
              <button
                key={code}
                onClick={() => setSelectedStateCode(code)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white border-saffron-400 shadow-lg shadow-saffron-500/25 scale-105'
                    : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800'
                }`}
              >
                <Navigation className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-saffron-400'}`} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected State Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedStateCode}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="glass-panel-glow rounded-3xl p-6 sm:p-10 border border-saffron-500/30 relative overflow-hidden shadow-2xl"
          >
            {/* Header Title Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800/80 pb-6 mb-8 gap-4">
              <div>
                <div className="flex items-center space-x-3 mb-1">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-saffron-400 bg-saffron-500/10 px-2.5 py-1 rounded border border-saffron-500/20">
                    {activeState.region} India Region
                  </span>
                  <span className="text-xs text-slate-400 font-medium">Capital: {activeState.capital}</span>
                </div>
                <h3 className="font-classical text-3xl sm:text-5xl font-black text-slate-100">
                  {activeState.name}
                </h3>
              </div>

              <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-saffron-500/30 max-w-sm">
                <div className="text-[11px] font-mono text-saffron-400 uppercase font-bold mb-1 flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Vande Mataram Connection</span>
                </div>
                <p className="text-xs text-slate-200 font-medium leading-relaxed">
                  {activeState.vandeConnection}
                </p>
              </div>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              
              {/* Sujalam / Rivers */}
              <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800 hover:border-sky-500/40 transition-colors">
                <div className="flex items-center space-x-2 text-sky-400 font-bold text-sm mb-2">
                  <Droplets className="w-4 h-4" />
                  <span>Rivers & Waterways (Sujalam)</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {activeState.waterRivers}
                </p>
              </div>

              {/* Suphalam / Agriculture */}
              <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-2">
                  <Wheat className="w-4 h-4" />
                  <span>Agriculture & Crops (Suphalam)</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {activeState.agriCrops}
                </p>
              </div>

              {/* Malayaja Shitalam / Forests */}
              <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 transition-colors">
                <div className="flex items-center space-x-2 text-teal-400 font-bold text-sm mb-2">
                  <Trees className="w-4 h-4" />
                  <span>Ecosystems & Flora (Malayaja)</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {activeState.natureForests}
                </p>
              </div>

              {/* Tech & Industries */}
              <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800 hover:border-saffron-500/40 transition-colors">
                <div className="flex items-center space-x-2 text-saffron-400 font-bold text-sm mb-2">
                  <Cpu className="w-4 h-4" />
                  <span>Tech & Industries (Shubhra)</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {activeState.industriesTech}
                </p>
              </div>

              {/* Culture & Monuments */}
              <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-colors">
                <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm mb-2">
                  <Landmark className="w-4 h-4" />
                  <span>Culture & Monuments (Mataram)</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {activeState.cultureHeritage}
                </p>
              </div>

              {/* Key Achievements */}
              <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition-colors">
                <div className="flex items-center space-x-2 text-purple-400 font-bold text-sm mb-2">
                  <Award className="w-4 h-4" />
                  <span>Pinnacle Achievement</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {activeState.achievements}
                </p>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
