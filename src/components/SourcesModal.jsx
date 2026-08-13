import React, { useState } from 'react';
import { masterSources } from '../data/sourcesData';
import { X, ExternalLink, ShieldCheck, Search, FileText } from 'lucide-react';

export default function SourcesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [search, setSearch] = useState("");

  const filteredSources = masterSources.filter(s =>
    s.institution.toLowerCase().includes(search.toLowerCase()) ||
    s.metric.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
      <div className="glass-panel-glow rounded-3xl w-full max-w-4xl max-h-[85vh] flex flex-col border border-saffron-500/40 shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-saffron-500/10 text-saffron-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-classical text-xl font-bold text-slate-100">
                Official Verification Sources Registry
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Verified Government, Constitutional & Global Institutions
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-slate-900/40 border-b border-slate-800">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search by Institution, Ministry, or Metric..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-saffron-500 transition-colors placeholder:text-slate-600 font-mono"
            />
          </div>
        </div>

        {/* Sources Table */}
        <div className="overflow-y-auto p-6 space-y-3 flex-1">
          {filteredSources.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-saffron-500/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-mono uppercase font-bold text-saffron-400 bg-saffron-500/10 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Updated: {item.lastUpdated}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-200">
                  {item.institution}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Metric Claim: <span className="text-slate-300 font-medium">{item.metric}</span>
                </p>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-saffron-500/20 text-slate-300 hover:text-saffron-300 border border-slate-700 text-xs font-semibold transition-colors self-start sm:self-center shrink-0"
              >
                <span>Visit Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-saffron-400" />
              </a>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 text-center text-xs text-slate-500 font-mono">
          All statistical data sourced exclusively from official Ministry reports, RBI bulletins, ISRO archives, and UNESCO lists.
        </div>

      </div>
    </div>
  );
}
