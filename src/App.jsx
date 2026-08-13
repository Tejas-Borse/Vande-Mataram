import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LyricExplorer from './components/LyricExplorer';
import ThenVsNow from './components/ThenVsNow';
import IndiaMap from './components/IndiaMap';
import IndiaInNumbers from './components/IndiaInNumbers';
import HistorySection from './components/HistorySection';
import QuizSection from './components/QuizSection';
import SourcesModal from './components/SourcesModal';
import AudioPlayer from './components/AudioPlayer';
import Footer from './components/Footer';

export default function App() {
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-saffron-500 selection:text-white font-sans">
      {/* Top Glassmorphic Navigation Bar */}
      <Navbar
        onOpenSources={() => setSourcesOpen(true)}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={() => setIsAudioPlaying(!isAudioPlaying)}
      />

      {/* Hero Opening Section */}
      <Hero onExploreClick={() => {
        const el = document.getElementById('lyrics');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }} />

      {/* Main Split-Screen Experience: Lyrics & Modern India */}
      <LyricExplorer onOpenSources={() => setSourcesOpen(true)} />

      {/* India Then vs India Now Comparison Timeline */}
      <ThenVsNow />

      {/* Interactive India Map */}
      <IndiaMap />

      {/* India In Numbers Statistics Dashboard */}
      <IndiaInNumbers onOpenSources={() => setSourcesOpen(true)} />

      {/* History & Freedom Movement Section */}
      <HistorySection />

      {/* Interactive Quiz */}
      <QuizSection />

      {/* Footer Tribute */}
      <Footer onOpenSources={() => setSourcesOpen(true)} />

      {/* Audio Player Control Bar */}
      <AudioPlayer
        isPlaying={isAudioPlaying}
        onTogglePlay={() => setIsAudioPlaying(!isAudioPlaying)}
      />

      {/* Verification Sources Registry Modal */}
      <SourcesModal
        isOpen={sourcesOpen}
        onClose={() => setSourcesOpen(false)}
      />
    </div>
  );
}
