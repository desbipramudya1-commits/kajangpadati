import React from 'react';
import confetti from 'canvas-confetti';
import {
  Heart,
  Sparkles
} from 'lucide-react';
import { ScrapbookData } from '../types';

interface HeaderControlsProps {
  data: ScrapbookData;
  onOpenEnvelopeMode: () => void;
}

export const HeaderControls: React.FC<HeaderControlsProps> = () => {
  // Trigger surprise heart and star confetti animation
  const triggerSurprise = () => {
    const scalar = 2;
    const heart = confetti.shapeFromText({ text: '❤️', scalar });
    const star = confetti.shapeFromText({ text: '✨', scalar });
    const rose = confetti.shapeFromText({ text: '🌸', scalar });

    confetti({
      shapes: [heart, star, rose],
      scalar,
      particleCount: 45,
      spread: 80,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#fef08a', '#e11d48']
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#fef08a', '#e11d48']
      });
    }, 200);
  };

  return (
    <header className="w-full max-w-[1100px] mx-auto mb-2 flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-white/95 border-2 border-pink-100 shadow-[0_10px_30px_rgba(244,114,182,0.1)]">
      {/* Brand & Context */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-400 via-pink-500 to-rose-500 flex items-center justify-center text-white shadow-md shadow-rose-200 border-2 border-white">
            <Heart className="w-5 h-5 fill-white animate-bounce [animation-duration:2.5s]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-lg font-bold text-stone-800 tracking-tight font-serif">
                Gugus 43 Kajang Padati
              </h1>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-pink-100 text-rose-700 font-bold border border-pink-200 shadow-sm flex items-center gap-1">
                <span>🌸</span> Our Memorise
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium">
              Halo Kak Nay &amp; Kak Nana, semoga suka yahh
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5 w-full md:w-auto justify-center md:justify-end">
        {/* Surprise Button */}
        <button
          onClick={triggerSurprise}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-2xl text-xs font-bold transition-all hover:scale-105 active:scale-95 shadow-md shadow-rose-200 border border-rose-300 cursor-pointer"
          title="Surprise!"
        >
          <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
          <span>Surprise ✨</span>
        </button>
      </div>
    </header>
  );
};
