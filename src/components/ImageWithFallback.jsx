import React, { useState } from 'react';
import { ImageOff, Sparkles } from 'lucide-react';

export default function ImageWithFallback({ src, alt, caption, className }) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={`w-full h-full min-h-[240px] bg-gradient-to-br from-slate-900 via-slate-950 to-saffron-950/40 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden border border-saffron-500/20 ${className}`}>
        <div className="w-16 h-16 rounded-full bg-saffron-500/10 border border-saffron-500/30 flex items-center justify-center text-saffron-400 mb-3 shadow-lg shadow-saffron-500/10">
          <Sparkles className="w-8 h-8" />
        </div>
        <h4 className="font-classical text-lg font-bold text-slate-200 mb-1">
          {caption || alt || "Visual Showcase"}
        </h4>
        <p className="text-xs text-saffron-400/80 font-mono">
          Modern India Digital Exhibition Visual
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || "India Visual"}
      onError={() => setError(true)}
      className={className}
    />
  );
}
