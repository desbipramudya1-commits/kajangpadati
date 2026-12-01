import React, { useRef } from 'react';
import { RedRibbonBow, VintageCamera, RedLilyFlower, BurgundyStar, RedTagSticker } from './Decorations';
import { Camera, Upload, Sparkles } from 'lucide-react';

interface PhotoGridProps {
  photos: [string, string, string, string];
  tagline1: string;
  tagline2: string;
  tagline3: string;
  quote: string;
  onUpdatePhoto?: (index: number, newUrl: string) => void;
  isEditable?: boolean;
}

export const PhotoGrid: React.FC<PhotoGridProps> = ({
  photos,
  tagline1,
  tagline2,
  tagline3,
  quote
}) => {
  return (
    <div className="relative w-full max-w-[480px] mx-auto select-none">
      {/* Decorative Outer Red Bougainvillea Foliage Overlay (Top Left) */}
      <div className="absolute -top-6 -left-6 w-32 h-32 pointer-events-none z-30 opacity-90 overflow-hidden">
        <div className="relative w-full h-full">
          <div className="w-10 h-10 rounded-full bg-[#b91c1c] blur-[1px] absolute top-2 left-2 opacity-80" />
          <div className="w-8 h-8 rounded-full bg-[#dc2626] blur-[1px] absolute top-6 left-8 opacity-90" />
          <div className="w-12 h-12 rounded-full bg-[#991b1b] blur-[1px] absolute top-10 left-1 opacity-75" />
          <div className="w-7 h-7 rounded-full bg-[#ef4444] blur-[1px] absolute top-3 left-12 opacity-85" />
        </div>
      </div>

      {/* Ribbon Bow Sticker (Top Left) */}
      <div className="absolute -top-5 -left-4 z-40">
        <RedRibbonBow className="w-20 h-20 md:w-24 md:h-24 transform -rotate-12 transition-transform hover:scale-110" />
      </div>

      {/* Vintage Camera Sticker (Top Right overlapping photo frame) */}
      <div className="absolute -top-8 -right-3 z-40">
        <VintageCamera className="w-24 h-16 md:w-32 md:h-20 transform rotate-12 transition-transform hover:scale-105 hover:rotate-6" />
      </div>

      {/* Red Tag Stickers on Edges */}
      {/* Tag 1: Left */}
      <div className="absolute top-[48%] -left-3 z-40 transform -translate-y-1/2 -rotate-3">
        <RedTagSticker text={tagline1 || 'Our Memorise'} className="shadow-lg" />
      </div>

      {/* Tag 2: Top Right */}
      <div className="absolute top-[35%] -right-2 z-40 transform -translate-y-1/2 rotate-2">
        <RedTagSticker text={tagline2 || 'New Year'} className="shadow-lg" />
      </div>

      {/* Tag 3: Bottom Right */}
      <div className="absolute bottom-[22%] -right-2 z-40 transform rotate-[-2deg]">
        <RedTagSticker text={tagline3 || 'Letter'} className="shadow-lg" />
      </div>

      {/* Burgundy Star Sticker (Mid-right) */}
      <div className="absolute top-[48%] right-5 z-40 transform translate-x-1/2">
        <BurgundyStar size={30} className="rotate-12 animate-pulse" />
      </div>

      {/* Main 4-Grid Photobooth Card Container */}
      <div className="relative bg-[#faf7f2] p-3 md:p-4 rounded-sm shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-[#e5ded3] overflow-visible">
        {/* 2x2 Photo Frame */}
        <div className="relative grid grid-cols-2 gap-2 bg-[#faf7f2] p-1">
          {/* Subtle Hairline Cross Divider */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
            <div className="w-full h-[1.5px] bg-[#d5cebe]/80" />
            <div className="absolute h-full w-[1.5px] bg-[#d5cebe]/80" />
          </div>

          {/* Photos */}
          {photos.map((url, idx) => (
            <div
              key={idx}
              className="group relative aspect-[3/4] bg-stone-100 overflow-hidden rounded-[2px] transition-all duration-300 shadow-inner"
            >
              <img
                src={url}
                alt={`Foto Kenangan PKKBN ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center brightness-100 contrast-105 group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        {/* Bottom Quote Strip */}
        <div className="mt-3.5 pt-2 pb-1 px-3 text-center border-t border-[#e8e0d2]">
          <p className="font-serif italic text-stone-800 text-xs md:text-sm tracking-wide leading-relaxed">
            &ldquo;{quote}&rdquo;
          </p>
        </div>
      </div>

      {/* Blooming Red Lily Flower (Bottom Left) */}
      <div className="absolute -bottom-6 -left-6 z-40">
        <RedLilyFlower className="w-24 h-24 md:w-28 md:h-28 transform -rotate-12 transition-transform hover:scale-110" />
      </div>

      {/* Extra floating Star near flower */}
      <div className="absolute -bottom-2 left-20 z-40">
        <BurgundyStar size={20} className="-rotate-45" />
      </div>
    </div>
  );
};
