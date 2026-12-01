import React, { useState } from 'react';
import { ScrapbookData } from './types';
import { LETTER_TEMPLATES } from './data/letterTemplates';
import { ScrapbookBoard } from './components/ScrapbookBoard';
import { HeaderControls } from './components/HeaderControls';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { OurMemoriesPage } from './components/OurMemoriesPage';
import {
  FileHeart,
  Mail,
  Heart,
  Camera,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [scrapbookData, setScrapbookData] = useState<ScrapbookData>(
    LETTER_TEMPLATES[0].data
  );
  const [currentPage, setCurrentPage] = useState<'letter' | 'memories'>('letter');
  const [showEnvelope, setShowEnvelope] = useState(true);

  // Quick switch template / page
  const handleSelectTemplate = (templateId: string) => {
    const found = LETTER_TEMPLATES.find((t) => t.id === templateId);
    if (found) {
      setScrapbookData(found.data);
      setCurrentPage('letter');
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#fef08a']
      });
    }
  };

  const handleOpenMemoriesPage = () => {
    setCurrentPage('memories');
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#fb7185', '#fda4af', '#fef08a']
    });
  };

  return (
    <div
      className="min-h-screen text-stone-800 relative overflow-x-hidden flex flex-col justify-between py-6 px-3 sm:px-6 selection:bg-rose-200 selection:text-rose-900 font-sans"
      style={{
        backgroundColor: '#faf3ec',
        backgroundImage: `
          radial-gradient(circle, #f9a8d4 1px, transparent 1px),
          radial-gradient(circle, #fcd34d 0.8px, transparent 0.8px)
        `,
        backgroundSize: '32px 32px, 64px 64px',
        backgroundPosition: '0 0, 16px 16px'
      }}
    >
      {/* Cute Floating Scrapbook Doodle Accents */}
      <div className="absolute top-4 left-6 hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#fff5ea] border border-amber-200 shadow-sm transform -rotate-6 select-none pointer-events-none opacity-85">
        <span className="text-xs">✨</span>
        <span className="text-[11px] font-mono font-bold text-amber-800 tracking-wider">Padati 43 Memory</span>
      </div>

      <div className="absolute top-6 right-8 hidden lg:flex items-center gap-1 px-3 py-1 rounded-full bg-rose-100 border border-rose-200 text-rose-700 shadow-sm transform rotate-6 select-none pointer-events-none text-[11px] font-bold">
        <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
        <span>For Our Kakak Asuh ♡</span>
      </div>

      <div className="absolute top-1/3 left-4 hidden xl:block select-none pointer-events-none transform -rotate-12 opacity-80">
        <div className="w-10 h-10 rounded-full bg-white border-2 border-yellow-200 flex items-center justify-center text-lg shadow-sm">
          🌼
        </div>
      </div>

      <div className="absolute top-1/2 right-6 hidden xl:block select-none pointer-events-none transform rotate-12 opacity-80">
        <div className="px-2.5 py-1 rounded-lg bg-pink-100 border border-pink-300 text-pink-700 text-xs font-bold shadow-sm">
          🎀 Special Letter
        </div>
      </div>

      {/* Interactive Envelope Opening Modal */}
      {showEnvelope && (
        <EnvelopeIntro
          kakakName={scrapbookData.kakakName}
          senderName={scrapbookData.senderName}
          onOpen={() => setShowEnvelope(false)}
        />
      )}

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto space-y-4">
        {/* Top Header & Action Controls */}
        <HeaderControls
          data={scrapbookData}
          onOpenEnvelopeMode={() => setShowEnvelope(true)}
        />

        {/* Quick Navigation / Template & Page Switcher Bar */}
        <div className="w-full max-w-[1100px] mx-auto flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white/95 border-2 border-pink-100/80 shadow-md shadow-pink-900/5 text-xs">
          <div className="flex items-center gap-2 text-stone-700">
            <div className="w-7 h-7 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-rose-500">
              <FileHeart className="w-4 h-4" />
            </div>
            <span className="font-bold text-stone-800 tracking-wide text-xs">
              Hmm, Apanyak?
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Bubble 1: Penting Banget (Page 1 - Surat) */}
            <button
              onClick={() => {
                handleSelectTemplate('akrab');
                setCurrentPage('letter');
              }}
              className={`px-3.5 py-1.5 rounded-xl font-bold transition-all text-xs flex items-center gap-2 cursor-pointer ${
                currentPage === 'letter'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-200 border border-rose-600'
                  : 'bg-stone-50 hover:bg-pink-50 text-stone-700 hover:text-rose-800 border border-stone-200 hover:border-pink-200'
              }`}
              title="Halaman 1: Surat & Scrapbook Kakak Asuh"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Penting Banget</span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded-md font-semibold ${
                  currentPage === 'letter'
                    ? 'bg-white/20 text-white'
                    : 'bg-stone-200/70 text-stone-600'
                }`}
              >
                Page 1 • Surat
              </span>
            </button>

            {/* Bubble 2: Our Memorise (Page 2 - Halaman Foto Banyak) */}
            <button
              onClick={handleOpenMemoriesPage}
              className={`px-3.5 py-1.5 rounded-xl font-bold transition-all text-xs flex items-center gap-2 cursor-pointer ${
                currentPage === 'memories'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-200 border border-rose-600'
                  : 'bg-stone-50 hover:bg-pink-50 text-stone-700 hover:text-rose-800 border border-stone-200 hover:border-pink-200'
              }`}
              title="Halaman 2: Our Memorise Album Galeri Foto Banyak"
            >
              <Camera className={`w-3.5 h-3.5 ${currentPage === 'memories' ? 'text-white' : 'text-rose-500'}`} />
              <span>Our Memorise</span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded-md font-semibold ${
                  currentPage === 'memories'
                    ? 'bg-white/20 text-white'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                Page 2 • Album Foto ♡
              </span>
            </button>

            {/* Open Envelope Replay */}
            <button
              onClick={() => setShowEnvelope(true)}
              className="px-3.5 py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-rose-800 border border-pink-200 hover:border-pink-300 flex items-center gap-1.5 transition-all text-xs font-bold cursor-pointer ml-1"
              title="Tampilkan kembali animasi amplop surat"
            >
              <Mail className="w-3.5 h-3.5 text-rose-500" />
              <span>Buka Amplop</span>
            </button>
          </div>
        </div>

        {/* Main Content Area: Switch between Page 1 (Surat) and Page 2 (Our Memorise) */}
        <main className="py-1">
          {currentPage === 'letter' ? (
            <div className="space-y-4">
              <ScrapbookBoard data={scrapbookData} />

              {/* Next Page / Page Flip Banner to Page 2 */}
              <div className="w-full max-w-[1100px] mx-auto p-4 rounded-2xl bg-white/90 border-2 border-pink-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-xl bg-pink-100 text-rose-600">
                    <Camera className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-stone-800">
                      Mau lihat foto-foto kenangan lainnya?
                    </h4>
                    <p className="text-[11px] text-stone-500">
                      Buka album penuh foto kenangan Gugus 43 Kajang Padati di halaman selanjutnya.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleOpenMemoriesPage}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xs shadow-md shadow-rose-200 transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
                >
                  <span>Buka Page 2: Our Memorise</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <OurMemoriesPage
              onBackToLetter={() => setCurrentPage('letter')}
            />
          )}
        </main>
      </div>

      {/* Cute Warm Scrapbook Footer */}
      <footer className="relative z-10 w-full max-w-[1100px] mx-auto mt-8 pt-5 pb-3 border-t border-rose-200/70 text-center text-xs text-stone-600 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-block px-3 py-1 rounded-full bg-rose-100 border border-rose-200 text-[11px] text-rose-800 font-bold">
            ♡ Gugus 43 Kajang Padati
          </span>
          <span className="text-stone-600 font-medium">Dibuat dengan dikejar matahari pagi</span>
        </div>
        <div className="text-stone-500 text-[11px] font-medium tracking-wide">
          🌸 Satu Rasa, Satu Karsa, Kajang Padati Berkarya 🌸
        </div>
      </footer>
    </div>
  );
}
