import React, { useState, useEffect } from 'react';
import { BookOpen, MapPin, BarChart2, History, HelpCircle, FileText, Music, Sparkles, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenSources, isAudioPlaying, onToggleAudio }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Lyrics & Meaning", href: "#lyrics" },
    { name: "Then vs Now", href: "#then-vs-now" },
    { name: "Interactive Map", href: "#india-map" },
    { name: "India in Numbers", href: "#india-numbers" },
    { name: "History", href: "#history" },
    { name: "Quiz", href: "#quiz" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#090d16]/90 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-2xl' : 'bg-transparent py-5'
    }`}>
      {/* Top Tricolor Strip */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron-500 via-white to-indiaGreen-500 opacity-90"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-saffron-500 via-amber-400 to-indiaGreen-500 p-[2px] shadow-lg shadow-saffron-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#090d16] rounded-full flex items-center justify-center">
              <span className="font-classical text-saffron-400 font-bold text-lg">व</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-classical font-extrabold text-lg tracking-wider text-slate-100 group-hover:text-saffron-400 transition-colors">
              VANDE MATARAM
            </span>
            <span className="text-[10px] tracking-widest text-slate-400 uppercase font-medium">
              From Words to Today's India
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-saffron-400 transition-colors py-1 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-saffron-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center space-x-3">
          {/* Audio Toggle Button in Navbar */}
          <button
            onClick={onToggleAudio}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
              isAudioPlaying 
                ? 'bg-saffron-500/20 border-saffron-500 text-saffron-300 shadow-lg shadow-saffron-500/20 animate-pulse'
                : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
            title="Toggle Vande Mataram Violin Background Music"
          >
            <Music className={`w-4 h-4 ${isAudioPlaying ? 'text-saffron-400 animate-spin' : ''}`} />
            <span>{isAudioPlaying ? '🎵 Music ON' : '🎵 Music OFF'}</span>
          </button>

          {/* Sources Modal Button */}
          <button
            onClick={onOpenSources}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all hover:border-saffron-500/40"
          >
            <FileText className="w-3.5 h-3.5 text-saffron-400" />
            <span>Sources</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#090d16]/95 backdrop-blur-xl border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-saffron-400"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => { onToggleAudio(); setMobileMenuOpen(false); }}
              className="flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold bg-saffron-500/20 text-saffron-300 border border-saffron-500/40"
            >
              <Music className="w-4 h-4 text-saffron-400" />
              <span>{isAudioPlaying ? '🎵 Music Playing' : '🎵 Enable Music'}</span>
            </button>
            <button
              onClick={() => { onOpenSources(); setMobileMenuOpen(false); }}
              className="flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700"
            >
              <FileText className="w-4 h-4 text-saffron-400" />
              <span>Citations</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
