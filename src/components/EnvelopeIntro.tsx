import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, MailOpen } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EnvelopeIntroProps {
  kakakName: string;
  senderName: string;
  onOpen: () => void;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  kakakName,
  senderName,
  onOpen
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenEnvelope = () => {
    setIsOpening(true);

    // Trigger sweet confetti burst
    confetti({
      particleCount: 60,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#880816', '#dc2626', '#fb7185', '#fef08a']
    });

    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md overflow-hidden select-none">
      <div className="relative flex flex-col items-center text-center max-w-md w-full p-8 sm:p-10 rounded-[36px] bg-[#fffaf5] border-2 border-pink-200 shadow-[0_25px_80px_rgba(180,40,70,0.25)] text-stone-800">
        {/* Cute Top Ribbon Tag */}
        <div className="mb-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-100 border border-pink-200 text-rose-800 text-xs font-bold shadow-sm">
          <span>💌 Surat Khusus Kakak Asuh</span>
        </div>

        {/* Envelope Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative w-72 sm:w-80 h-52 sm:h-56 cursor-pointer group my-2"
          onClick={handleOpenEnvelope}
        >
          {/* Envelope Body */}
          <div
            className="absolute inset-0 rounded-2xl shadow-[0_15px_35px_rgba(120,20,35,0.35)] border-2 border-rose-900 overflow-hidden"
            style={{
              backgroundColor: '#4a0d15',
              backgroundImage:
                'repeating-linear-gradient(90deg, #3d0810 0px, #3d0810 4px, #58121c 4px, #58121c 8px)'
            }}
          >
            {/* Envelope Flap Fold Lines */}
            <svg viewBox="0 0 320 220" className="w-full h-full absolute inset-0">
              <path
                d="M 0 0 L 160 120 L 320 0 Z"
                fill="#5c131e"
                stroke="#2a0409"
                strokeWidth="1.5"
                className={`origin-top transition-transform duration-700 ${
                  isOpening ? '-scale-y-100' : ''
                }`}
              />
              <path d="M 0 220 L 160 120 L 320 220 Z" fill="#3f0a11" stroke="#2a0409" strokeWidth="1" />
              <path d="M 0 0 L 160 120 L 0 220 Z" fill="#460b13" stroke="#2a0409" strokeWidth="1" />
              <path d="M 320 0 L 160 120 L 320 220 Z" fill="#460b13" stroke="#2a0409" strokeWidth="1" />
            </svg>

            {/* Letter Inside peeking out during opening */}
            {isOpening && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: -80, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute left-6 right-6 top-8 h-40 bg-[#faf6ee] rounded-t-xl shadow-2xl p-4 flex flex-col items-center justify-center border border-amber-200"
              >
                <Heart className="w-8 h-8 text-rose-500 fill-rose-400 animate-pulse" />
                <span className="text-stone-800 text-xs font-serif font-bold mt-2">
                  Membuka Scrapbook Kenangan...
                </span>
              </motion.div>
            )}
          </div>

          {/* Golden / Crimson Wax Seal in Center */}
          <div
            className={`absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-300 ${
              isOpening ? 'scale-0 opacity-0' : 'group-hover:scale-110'
            }`}
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-500 via-red-600 to-rose-700 p-1 shadow-[0_6px_20px_rgba(0,0,0,0.4)] border-2 border-amber-200 flex items-center justify-center">
              <div className="w-11 h-11 rounded-full border border-dashed border-amber-200/80 flex flex-col items-center justify-center text-white">
                <Heart className="w-4 h-4 fill-white mb-0.5" />
                <span className="text-[8px] font-mono font-bold tracking-widest text-amber-100">43</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Text Instruction */}
        <div className="mt-4 space-y-1.5">
          <h2 className="text-xl font-bold text-stone-800 tracking-tight font-serif">
            Gugus 43 Kajang Padati
          </h2>
          <p className="text-stone-500 text-xs max-w-xs mx-auto">
            Sebuah persembahan kecil penuh terima kasih dan kenangan hangat selama masa PKKBN.
          </p>

          <button
            onClick={handleOpenEnvelope}
            disabled={isOpening}
            className="mt-4 inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-rose-200 transition-all hover:scale-105 active:scale-95 border-2 border-white tracking-wide cursor-pointer"
          >
            <MailOpen className="w-4 h-4 text-pink-100" />
            <span>{isOpening ? 'Membuka Surat...' : 'YUK BUKA YUK'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
