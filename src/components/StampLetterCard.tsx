import React from 'react';
import { VintagePostageStamp, BurgundyStar, RedLilyFlower } from './Decorations';
import { Heart, Sparkles, Copy, Check } from 'lucide-react';

interface StampLetterCardProps {
  greeting: string;
  paragraphs: string[];
  closingText: string;
  stampDate?: string;
  onEdit?: () => void;
  isEditable?: boolean;
}

export const StampLetterCard: React.FC<StampLetterCardProps> = ({
  greeting,
  paragraphs,
  closingText,
  stampDate = 'AUG 2024',
  onEdit,
  isEditable = true
}) => {
  const [copied, setCopied] = React.useState(false);

  const fullLetterText = `${greeting}\n\n${paragraphs.join('\n\n')}\n\n${closingText}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullLetterText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Postage Stamp Sticker (Top Left) */}
      <div className="absolute -top-4 -left-4 z-40">
        <VintagePostageStamp dateText={stampDate} className="w-20 h-24 md:w-24 md:h-28" />
      </div>

      {/* Burgundy Stars on Card perimeter */}
      {/* Star 1: Top Right */}
      <div className="absolute -top-2 right-6 z-40 transform rotate-12">
        <BurgundyStar size={34} />
      </div>

      {/* Star 2: Mid Right */}
      <div className="absolute top-[42%] -right-4 z-40 transform -rotate-12">
        <BurgundyStar size={32} />
      </div>

      {/* Star 3: Bottom Left */}
      <div className="absolute -bottom-3 -left-3 z-40 transform rotate-45">
        <BurgundyStar size={36} />
      </div>

      {/* Scalloped Stamp Paper Card */}
      <div
        className="relative bg-[#ffffff] p-6 md:p-8 md:pl-10 text-stone-900 shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-300"
        style={{
          /* Scalloped Postage Stamp Border Effect */
          clipPath: `polygon(
            0% 0%,
            100% 0%,
            100% 100%,
            0% 100%
          )`,
          borderRadius: '4px',
          boxShadow: '0 12px 36px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,0,0,0.05)'
        }}
      >
        {/* Scalloped Edge Perforations (Visual Punch Holes along all 4 borders) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[4px] border-[6px] border-transparent">
          {/* Top Stamp Scallops */}
          <div
            className="absolute -top-3 left-0 right-0 h-4"
            style={{
              backgroundImage: 'radial-gradient(circle, #3d0a10 5.5px, transparent 6px)',
              backgroundSize: '18px 18px',
              backgroundPosition: 'center top'
            }}
          />
          {/* Bottom Stamp Scallops */}
          <div
            className="absolute -bottom-3 left-0 right-0 h-4"
            style={{
              backgroundImage: 'radial-gradient(circle, #3d0a10 5.5px, transparent 6px)',
              backgroundSize: '18px 18px',
              backgroundPosition: 'center bottom'
            }}
          />
          {/* Left Stamp Scallops */}
          <div
            className="absolute top-0 bottom-0 -left-3 w-4"
            style={{
              backgroundImage: 'radial-gradient(circle, #3d0a10 5.5px, transparent 6px)',
              backgroundSize: '18px 18px',
              backgroundPosition: 'left center'
            }}
          />
          {/* Right Stamp Scallops */}
          <div
            className="absolute top-0 bottom-0 -right-3 w-4"
            style={{
              backgroundImage: 'radial-gradient(circle, #3d0a10 5.5px, transparent 6px)',
              backgroundSize: '18px 18px',
              backgroundPosition: 'right center'
            }}
          />
        </div>

        {/* Inner Card Content */}
        <div className="relative z-10 pt-4 sm:pt-2">
          {/* Letter Title / Greeting */}
          <div className="flex items-center justify-between border-b border-stone-200/80 pb-2.5 mb-4 pl-14 sm:pl-16">
            <h2 className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-stone-900 font-sans">
              {greeting}
            </h2>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-stone-500 hover:text-rose-800 bg-stone-100 hover:bg-rose-50 px-2.5 py-1 rounded transition-colors"
              title="Salin Teks Surat"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-700">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>

          {/* Letter Body Paragraphs */}
          <div className="space-y-3 text-[12.5px] sm:text-[13.5px] md:text-[14px] leading-relaxed text-stone-800 font-sans tracking-normal text-justify">
            {paragraphs.map((p, idx) => (
              <p key={idx} className="first-letter:font-semibold">
                {p}
              </p>
            ))}
          </div>

          {/* Signature & Closing */}
          <div className="mt-5 pt-3 flex flex-col items-end text-right pr-4">
            <span
              className="text-base sm:text-lg md:text-xl font-serif italic text-stone-900 font-bold tracking-wide"
              style={{ fontFamily: "'Dancing Script', 'Playfair Display', cursive, serif" }}
            >
              {closingText}
            </span>
          </div>
        </div>
      </div>

      {/* Blooming Red Lily Flower (Bottom Right) */}
      <div className="absolute -bottom-6 -right-6 z-40">
        <RedLilyFlower className="w-24 h-24 md:w-28 md:h-28 transform rotate-12 transition-transform hover:scale-110" />
      </div>
    </div>
  );
};
