/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageInfo } from '../types';
import { LAKES_SPOTS } from '../data/parkData';
import { Compass, Ship, Waves, Info } from 'lucide-react';

interface PageLakesProps {
  info: PageInfo;
}

export default function PageLakes({ info }: PageLakesProps) {
  const [selectedSide, setSelectedSide] = React.useState<'East' | 'West'>('East');
  const [ripples, setRipples] = React.useState<{ id: number; x: number; y: number }[]>([]);
  const [koiFedCount, setKoiFedCount] = React.useState(0);

  const lakeData = LAKES_SPOTS.find((l) => l.side === selectedSide) || LAKES_SPOTS[0];

  const handleLakeAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { id: Date.now(), x, y };

    setRipples((prev) => [...prev, newRipple]);
    if (selectedSide === 'West') {
      setKoiFedCount((prev) => prev + 1);
    }
    // Auto clear ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 1200);
  };

  return (
    <div id="page-lakes-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Title & Side Switch */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <Waves className="w-3.5 h-3.5 text-warm-sage" />
            <span>双湖映碧 · 东碧西秀一镜开</span>
          </span>

          <h2 className="font-serif text-3xl sm:text-4.5xl font-normal text-warm-dark tracking-tight leading-[1.12]">
            {info.title}
            <span className="block mt-2 text-2xl text-warm-sage italic font-serif font-normal">{info.subtitle}</span>
          </h2>

          <p className="text-sm font-serif italic text-warm-dark/95 mt-5 leading-relaxed pl-4 border-l border-warm-dark">
            {info.tagline}
          </p>

          <p className="text-xs sm:text-sm text-warm-dark/80 mt-4 leading-relaxed font-sans">
            {info.description}
          </p>

          {/* Toggle buttons */}
          <div className="mt-8 flex gap-2 p-1 bg-white border border-warm-border rounded-sm">
            <button
              id="lake-btn-east"
              onClick={() => setSelectedSide('East')}
              className={`flex-1 py-2 text-xs font-bold font-sans uppercase tracking-widest rounded-sm cursor-pointer transition-all border ${
                selectedSide === 'East'
                  ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                  : 'hover:bg-warm-badge text-warm-dark border-transparent'
              }`}
            >
              华美 · 东湖水面 (East)
            </button>
            <button
              id="lake-btn-west"
              onClick={() => setSelectedSide('West')}
              className={`flex-1 py-2 text-xs font-bold font-sans uppercase tracking-widest rounded-sm cursor-pointer transition-all border ${
                selectedSide === 'West'
                  ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                  : 'hover:bg-warm-badge text-warm-dark border-transparent'
              }`}
            >
              清幽 · 西湖荷塘 (West)
            </button>
          </div>
        </div>

        <p className="text-xs text-warm-sage font-serif italic mt-6 lg:mt-0">
          双湖清虚。东湖看斜照落在大榕树后，西湖听微澜划过朱栏曲桥。
        </p>
      </div>

      {/* Right Column: Dynamic Interactive Ripple Pond & Info sheet */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSide}
            initial={{ opacity: 0, x: selectedSide === 'East' ? 15 : -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: selectedSide === 'East' ? -15 : 15 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col justify-between"
          >
            <div>
              {/* Lake Section title */}
              <h3 className="text-sm font-bold uppercase tracking-widest text-warm-dark border-b border-warm-border pb-3">
                {lakeData.name}
              </h3>

              {/* Serene Lake Image Block */}
              <div className="mt-4 aspect-[21/9] w-full rounded-sm border border-warm-border overflow-hidden relative bg-white p-0.5 shadow-2xs">
                <img
                  src={selectedSide === 'East'
                    ? "https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&w=600&q=80"
                    : "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80"
                  }
                  alt={lakeData.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xs grayscale select-none hover:grayscale-0 transition-all duration-750 ease-in-out"
                />
              </div>

              <p className="text-xs sm:text-sm text-warm-dark/80 mt-4 leading-relaxed font-sans">
                {lakeData.description}
              </p>

              {/* Activities list */}
              <div className="mt-5">
                <h4 className="text-[10px] font-bold text-warm-dark uppercase tracking-widest font-sans mb-2.5">
                  经典游览体验 (Experiences)
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {lakeData.activities.map((act) => (
                    <span
                      key={act}
                      className="text-[11px] bg-white text-warm-dark px-2.5 py-1 rounded-sm border border-warm-border font-serif"
                    >
                      {act}
                    </span>
                  ))}
                </div>
              </div>

              {/* Scenic warning/tips */}
              <div className="mt-4 p-3.5 bg-white rounded-sm border border-warm-border flex gap-2.5 text-xs text-warm-dark shadow-xs">
                <Info className="w-4 h-4 text-warm-sage shrink-0 mt-0.5" />
                <p className="leading-relaxed font-sans">
                  <span className="font-bold font-serif text-warm-dark">观景秘籍：</span>
                  {lakeData.tips}
                </p>
              </div>
            </div>

            {/* Interactive Ripple Pond Simulator */}
            <div className="mt-8">
              <span className="text-[9px] uppercase font-mono tracking-widest text-warm-sage block mb-2 font-bold">
                {selectedSide === 'East' ? '双击/点击水域体验湖面划船 (Click to paddle)' : '点击水面投下鱼食吸引红尾锦鲤 (Click to feed Koi)'}
              </span>

              <div
                id="interactive-lake-pond"
                onClick={handleLakeAreaClick}
                className="h-32 bg-white rounded-sm border border-warm-border flex items-center justify-center relative overflow-hidden cursor-crosshair select-none shadow-xs"
              >
                {/* Embedded ripples */}
                {ripples.map((ripple) => (
                  <motion.div
                    key={ripple.id}
                    initial={{ scale: 0, opacity: 0.8 }}
                    animate={{ scale: 5, opacity: 0 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      left: ripple.x - 20,
                      top: ripple.y - 20,
                      width: 40,
                      height: 40,
                    }}
                    className="rounded-full border border-warm-dark pointer-events-none"
                  />
                ))}

                <div className="text-center z-10 pointer-events-none p-4">
                  <Compass className="w-5 h-5 text-warm-sage mx-auto animate-pulse" />
                  <p className="text-xs font-bold text-warm-dark mt-1.5 font-serif">
                    {selectedSide === 'East' ? '荡起双桨涟漪' : `锦鲤争相扑食！累计投食数: ${koiFedCount}`}
                  </p>
                  <p className="text-[10px] text-warm-sage mt-0.5 font-sans">
                    {selectedSide === 'East' ? '点击划出波形痕迹' : '白荷叶底下正有红尾游过'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
