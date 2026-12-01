import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Heart,
  Maximize2,
  Grid,
  Film,
  BookOpen
} from 'lucide-react';
import { MemoryPhoto, DEFAULT_MEMORIES } from './MemoriesSliderModal';

interface OurMemoriesPageProps {
  onBackToLetter: () => void;
}

export const OurMemoriesPage: React.FC<OurMemoriesPageProps> = ({
  onBackToLetter
}) => {
  const memories = DEFAULT_MEMORIES;
  const [activeTab, setActiveTab] = useState<'grid' | 'slide'>('grid');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null);

  // Slideshow interval
  useEffect(() => {
    if (!isPlaying || activeTab !== 'slide' || memories.length <= 1) return;
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % memories.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPlaying, activeTab, memories.length]);

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const currentSlidePhoto = memories[slideIndex] || memories[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-6"
    >
      {/* Top Navigation Banner & Breadcrumb */}
      <div className="w-full bg-[#fffdfa]/95 border-2 border-pink-200/90 rounded-[24px] p-4 sm:p-5 shadow-lg shadow-pink-900/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToLetter}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-rose-50 border-2 border-pink-200 text-rose-700 font-bold text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer group"
            title="Kembali ke Halaman Surat"
          >
            <ArrowLeft className="w-4 h-4 text-rose-500 group-hover:-translate-x-1 transition-transform" />
            <span>Kembali ke Surat (Page 1)</span>
          </button>

          <div className="hidden sm:block h-7 w-[1px] bg-pink-200" />

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold border border-pink-200">
                Halaman 2 / 2
              </span>
              <h2 className="text-base sm:text-lg font-bold text-stone-800 font-serif flex items-center gap-1.5">
                Our Memorise Album 🌸
              </h2>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Galeri Foto Kenangan &amp; Momen Kebersamaan Gugus 43 Kajang Padati
            </p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center flex-wrap gap-2 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center p-1 bg-stone-100/90 rounded-2xl border border-stone-200">
            <button
              onClick={() => setActiveTab('grid')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'grid'
                  ? 'bg-white text-rose-700 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Grid Album</span>
            </button>
            <button
              onClick={() => setActiveTab('slide')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'slide'
                  ? 'bg-white text-rose-700 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Slide Show</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW MODE 1: GRID SCRAPBOOK ALBUM */}
      {activeTab === 'grid' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
            {memories.map((m, idx) => {
              const rotationClasses = [
                '-rotate-1 hover:rotate-0',
                'rotate-1 hover:rotate-0',
                '-rotate-1 hover:rotate-0',
                'rotate-1 hover:rotate-0'
              ];
              const rotation = rotationClasses[idx % rotationClasses.length];

              return (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => setSelectedPhoto(m)}
                  className={`group relative bg-white p-3.5 sm:p-4 rounded-2xl border-2 border-pink-100 shadow-md hover:shadow-xl transition-all duration-300 transform ${rotation} cursor-pointer flex flex-col justify-between`}
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-amber-100/90 border border-amber-200/90 shadow-sm rounded-sm z-20 flex items-center justify-center text-[9px] font-mono text-amber-800 font-bold uppercase tracking-wider select-none pointer-events-none">
                    PADATI #{idx + 1}
                  </div>

                  <div className="relative w-full aspect-[3/4] bg-stone-100 rounded-xl overflow-hidden shadow-inner border border-stone-200/70 mb-3">
                    <img
                      src={m.url}
                      alt={m.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {m.tag && (
                      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                        🌸 {m.tag}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-rose-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-white/90 text-stone-800 text-xs font-bold flex items-center gap-1 shadow-md">
                        <Maximize2 className="w-3.5 h-3.5 text-rose-500" /> Lihat Detail
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-pink-100/70 text-[11px] text-stone-500 flex items-center justify-between">
                    <span className="font-semibold flex items-center gap-1 text-rose-600">
                      <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                      {m.date || 'Memori Gugus 43'}
                    </span>
                    <span className="text-stone-400 font-mono text-[10px]">
                      Gugus 43
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW MODE 2: SLIDE SHOW */}
      {activeTab === 'slide' && (
        <div className="space-y-4">
          <div className="relative w-full max-w-2xl mx-auto bg-[#fffdfa] p-4 sm:p-6 rounded-[28px] border-2 border-pink-200 shadow-xl flex flex-col items-center">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-6 bg-amber-100 border border-amber-200 shadow-sm rounded-sm rotate-1 z-20 flex items-center justify-center text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold pointer-events-none">
              PADATI 43 SLIDE
            </div>

            <div className="relative w-full aspect-[3/4] max-h-[500px] bg-stone-100 rounded-2xl overflow-hidden shadow-inner border border-stone-200">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlidePhoto.id}
                  src={currentSlidePhoto.url}
                  alt={currentSlidePhoto.caption || 'Foto Gugus 43'}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="w-full h-full object-cover object-center"
                />
              </AnimatePresence>

              {currentSlidePhoto.tag && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-black/60 backdrop-blur-md text-white text-xs font-bold border border-white/20 shadow-md">
                  🌸 {currentSlidePhoto.tag}
                </div>
              )}

              {currentSlidePhoto.date && (
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-white/90 backdrop-blur-md text-stone-800 text-xs font-semibold border border-stone-200 shadow-sm">
                  {currentSlidePhoto.date}
                </div>
              )}
            </div>

            <div className="w-full pt-3 px-2 flex items-center justify-between text-xs text-rose-500 font-bold">
              <span>Gugus 43 Kajang Padati</span>
              <span>Slide #{slideIndex + 1} of {memories.length}</span>
            </div>

            <button
              onClick={handlePrev}
              className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white hover:bg-rose-500 hover:text-white text-stone-700 shadow-xl border-2 border-pink-200 transition-all hover:scale-110 active:scale-95 cursor-pointer z-30"
              title="Foto Sebelumnya"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white hover:bg-rose-500 hover:text-white text-stone-700 shadow-xl border-2 border-pink-200 transition-all hover:scale-110 active:scale-95 cursor-pointer z-30"
              title="Foto Berikutnya"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="w-full max-w-2xl mx-auto bg-white/90 p-4 rounded-2xl border-2 border-pink-100 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                  isPlaying
                    ? 'bg-rose-500 text-white border-rose-600 shadow-sm'
                    : 'bg-stone-50 hover:bg-pink-50 text-stone-700 border-stone-200'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Jeda Auto Slide</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Mulai Auto Slide</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-1.5">
                {memories.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      slideIndex === idx
                        ? 'w-6 bg-rose-500'
                        : 'w-2 bg-stone-200 hover:bg-rose-300'
                    }`}
                  />
                ))}
              </div>

              <span className="font-bold text-stone-700">
                {slideIndex + 1} dari {memories.length} Foto
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
              {memories.map((m, idx) => (
                <button
                  key={m.id}
                  onClick={() => setSlideIndex(idx)}
                  className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    slideIndex === idx
                      ? 'border-rose-500 ring-2 ring-rose-300 scale-105'
                      : 'border-stone-200 opacity-60 hover:opacity-100 hover:border-pink-300'
                  }`}
                >
                  <img
                    src={m.url}
                    alt={m.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Full View */}
      <AnimatePresence>
        {selectedPhoto && (
          <div
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-[#fffdfa] border-2 border-pink-200 rounded-[28px] p-4 sm:p-6 shadow-2xl overflow-hidden"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 mb-4">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs px-2.5 py-1 rounded-lg bg-pink-100 text-rose-700 font-bold border border-pink-200">
                  🌸 {selectedPhoto.tag || 'Padati 43 Memory'}
                </span>
                <span className="text-xs text-stone-500 font-medium">
                  {selectedPhoto.date || 'PKKBN Gugus 43'}
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-pink-100 flex justify-end">
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="px-5 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-200 cursor-pointer"
                >
                  Tutup Foto
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Floating Navigation Button to return to Letter */}
      <div className="pt-4 flex justify-center">
        <button
          onClick={onBackToLetter}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-sm shadow-lg shadow-rose-200 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          <span>Kembali Baca Surat Kakak Asuh (Page 1)</span>
        </button>
      </div>
    </motion.div>
  );
};
