import React from 'react';
import { ScrapbookData } from '../types';
import { PhotoGrid } from './PhotoGrid';
import { StampLetterCard } from './StampLetterCard';

interface ScrapbookBoardProps {
  data: ScrapbookData;
  onUpdatePhoto?: (index: number, newUrl: string) => void;
  onOpenEditModal?: () => void;
}

export const ScrapbookBoard: React.FC<ScrapbookBoardProps> = ({
  data
}) => {
  return (
    <div
      id="scrapbook-canvas"
      className="relative w-full max-w-[1100px] mx-auto rounded-[28px] md:rounded-[36px] overflow-hidden shadow-[0_20px_50px_rgba(225,29,72,0.12)] border-2 border-pink-100/90 bg-white/95 p-2.5 sm:p-3 md:p-3.5"
    >
      {/* 2-Column Layout Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px] rounded-[22px] md:rounded-[28px] overflow-hidden border border-stone-200 shadow-inner">
        {/* Left Panel: Outdoor Street & Foliage Background with PhotoGrid */}
        <div className="lg:col-span-6 relative p-6 sm:p-8 md:p-10 flex items-center justify-center overflow-hidden bg-stone-950">
          {/* Street & Brick Wallpaper Texture */}
          <div
            className="absolute inset-0 bg-cover bg-center brightness-60 contrast-110 saturate-75 scale-105"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80)'
            }}
          />
          {/* Subtle Dark Vignette & Grain */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/30 to-black/80 pointer-events-none" />

          {/* Photo Grid Overlay */}
          <div className="relative z-10 w-full">
            <PhotoGrid
              photos={data.photos}
              tagline1={data.tagline1}
              tagline2={data.tagline2}
              tagline3={data.tagline3}
              quote={data.quote}
            />
          </div>
        </div>

        {/* Right Panel: Deep Burgundy Corduroy / Velvet Ribbed Background with Letter Card */}
        <div
          className="lg:col-span-6 relative p-6 sm:p-8 md:p-10 flex items-center justify-center overflow-hidden border-t lg:border-t-0 lg:border-l border-rose-950/60"
          style={{
            backgroundColor: '#400910',
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                rgba(30, 4, 8, 0.95) 0px,
                rgba(30, 4, 8, 0.95) 3px,
                rgba(75, 12, 20, 0.95) 3px,
                rgba(75, 12, 20, 0.95) 6px,
                rgba(95, 18, 28, 0.95) 6px,
                rgba(95, 18, 28, 0.95) 9px,
                rgba(50, 8, 14, 0.95) 9px,
                rgba(50, 8, 14, 0.95) 12px
              )
            `,
            backgroundSize: '12px 100%'
          }}
        >
          {/* Velvet Shadow Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/50 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none" />

          {/* Letter Card Overlay */}
          <div className="relative z-10 w-full">
            <StampLetterCard
              greeting={data.letterGreeting}
              paragraphs={data.letterParagraphs}
              closingText={data.closingText}
              stampDate={data.stampDate}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
