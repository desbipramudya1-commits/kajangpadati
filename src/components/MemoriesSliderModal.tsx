import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Sparkles,
  Camera
} from 'lucide-react';
import kasuhBouquetImg from '../assets/images/kasuh_bouquet_1786895330486.jpg';
import gugusGroupLawnImg from '../assets/images/gugus_group_lawn_1786895348207.jpg';
import gugusSelfieCourtImg from '../assets/images/gugus_selfie_court_1786895373280.jpg';
import gugusStudioPoseImg from '../assets/images/gugus_studio_pose_1786895393723.jpg';
import type { MemoryPhoto } from '../types';

export type { MemoryPhoto };

export const DEFAULT_MEMORIES: MemoryPhoto[] = [
  {
    id: 'm1',
    url: kasuhBouquetImg,
    caption: 'Momen manis Kakak Asuh tercinta memegang buket bunga apresiasi dari Gugus 43 ♡ (KASUH KITA ♡)',
    date: 'Penutupan PKKBN',
    tag: 'Kasuh Terbaik'
  },
  {
    id: 'm2',
    url: gugusGroupLawnImg,
    caption: 'Potret keluarga besar Gugus 43 Kajang Padati lengkap bersama Kakak Asuh tersayang di lapangan kampus.',
    date: 'Momen Kebersamaan',
    tag: 'Keluarga Gugus 43'
  },
  {
    id: 'm3',
    url: gugusSelfieCourtImg,
    caption: 'Selfie ceria satu angkatan di lapangan olahraga dengan topi dan atribut PKKBN lengkap!',
    date: 'Sesi Lapangan',
    tag: 'Ceria & Semangat'
  },
  {
    id: 'm4',
    url: gugusStudioPoseImg,
    caption: 'Pose seru & heboh ala aksi tentara Studio 23 bersama Kakak Asuh paling keren!',
    date: 'Momen Seru',
    tag: 'Studio 23 Action'
  }
];

interface MemoriesSliderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MemoriesSliderModal: React.FC<MemoriesSliderModalProps> = ({
  isOpen,
  onClose
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const memories = DEFAULT_MEMORIES;

  // Autoplay slider logic
  useEffect(() => {
    if (!isPlaying || !isOpen || memories.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % memories.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPlaying, isOpen, memories.length]);

  if (!isOpen) return null;

  const currentPhoto = memories[currentIndex] || memories[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-900/70 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#fffdfa] border-2 border-pink-200 rounded-[28px] shadow-[0_25px_80px_rgba(225,29,72,0.25)] overflow-hidden text-stone-800 my-4 flex flex-col max-h-[92vh]">
        {/* Header Modal */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-pink-100 bg-rose-50/60 shrink-0">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-200">
              <Camera className="w-5 h-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-stone-800 font-serif">
                  Our Memorise • Slide Galeri Foto
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-100 text-rose-700 font-bold border border-pink-200 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-rose-500" /> Gugus 43 Kajang Padati
                </span>
              </div>
              <p className="text-xs text-stone-500">
                Kumpulan potret hangat, tawa, dan kenangan tak terlupakan bersama Kakak Asuh ♡
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-rose-600 rounded-xl hover:bg-rose-100/60 transition-colors cursor-pointer"
            title="Tutup Galeri"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Slider Area */}
        <div className="relative flex-1 min-h-[320px] sm:min-h-[400px] max-h-[55vh] bg-stone-900/5 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          <div className="relative w-full max-w-xl bg-white p-3 sm:p-4 rounded-2xl shadow-xl border-2 border-pink-100 flex flex-col items-center">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-amber-100/90 border border-amber-200/80 shadow-sm rounded-sm rotate-1 z-20 flex items-center justify-center text-[10px] font-mono text-amber-800 uppercase tracking-widest pointer-events-none">
              PADATI 43
            </div>

            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-stone-100 rounded-xl overflow-hidden shadow-inner border border-stone-200">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto.id}
                  src={currentPhoto.url}
                  alt={currentPhoto.caption}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="w-full h-full object-cover object-center"
                />
              </AnimatePresence>

              {currentPhoto.tag && (
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-[11px] font-bold border border-white/20 shadow-md">
                  🌸 {currentPhoto.tag}
                </div>
              )}

              {currentPhoto.date && (
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-lg bg-white/90 backdrop-blur-md text-stone-700 text-[10px] font-semibold border border-stone-200 shadow-sm">
                  {currentPhoto.date}
                </div>
              )}
            </div>

            <div className="w-full pt-2.5 px-1 flex items-center justify-between text-stone-700">
              <span className="text-[11px] text-rose-500 font-bold">
                Kenangan Gugus 43 Kajang Padati ♡
              </span>
              <span className="text-[11px] text-stone-400 font-mono">
                Slide #{currentIndex + 1} of {memories.length}
              </span>
            </div>
          </div>

          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 z-30 p-2.5 sm:p-3 rounded-full bg-white/90 hover:bg-rose-500 hover:text-white text-stone-700 shadow-lg border border-pink-200 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            title="Foto Sebelumnya"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-4 z-30 p-2.5 sm:p-3 rounded-full bg-white/90 hover:bg-rose-500 hover:text-white text-stone-700 shadow-lg border border-pink-200 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            title="Foto Berikutnya"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <div className="p-3 sm:p-4 border-t border-pink-100 bg-[#fffdfa] shrink-0 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-stone-700 text-xs px-2.5 py-1 rounded-xl bg-stone-100 border border-stone-200">
                {currentIndex + 1} / {memories.length} Foto
              </span>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-2.5 py-1 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                  isPlaying
                    ? 'bg-rose-500 text-white border-rose-600 shadow-sm'
                    : 'bg-stone-50 hover:bg-pink-50 text-stone-700 border-stone-200'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Jeda Slide</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>Auto Slide</span>
                  </>
                )}
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              {memories.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx
                      ? 'w-6 bg-rose-500'
                      : 'w-2 bg-stone-200 hover:bg-rose-300'
                  }`}
                  title={`Ke Foto #${idx + 1}`}
                />
              ))}
            </div>

            <span className="text-[11px] text-stone-400 font-semibold">
              Gunakan panah kiri/kanan untuk slide
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 no-scrollbar">
            {memories.map((m, idx) => (
              <button
                key={m.id}
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer group shadow-sm ${
                  currentIndex === idx
                    ? 'border-rose-500 ring-2 ring-rose-300 scale-105'
                    : 'border-stone-200 opacity-65 hover:opacity-100 hover:border-pink-300'
                }`}
              >
                <img
                  src={m.url}
                  alt={m.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white font-bold text-center py-0.5 truncate px-0.5">
                  #{idx + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
