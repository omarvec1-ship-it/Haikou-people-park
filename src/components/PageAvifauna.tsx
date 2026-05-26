/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageInfo } from '../types';
import { BIRDS } from '../data/parkData';
import { Twitter, Music, Flame, Landmark, Sparkles } from 'lucide-react';

interface PageAvifaunaProps {
  info: PageInfo;
}

export default function PageAvifauna({ info }: PageAvifaunaProps) {
  const [selectedBirdName, setSelectedBirdName] = React.useState<string>(BIRDS[0].name);
  const [isSinging, setIsSinging] = React.useState(false);
  const [singingText, setSingingText] = React.useState('');

  const bird = BIRDS.find((b) => b.name === selectedBirdName) || BIRDS[0];

  const handleSing = () => {
    setIsSinging(true);
    // Custom phonetics for each bird
    let sound = '啾啾 喳喳~ 翠竹鸣笛';
    if (bird.name.includes('白头')) sound = '急促婉转 叽喳 叽喳~';
    else if (bird.name.includes('长尾')) sound = '高亢清脆 萧萧 哩哩~';
    else if (bird.name.includes('画眉')) sound = '圆润华丽 哩哦 哩哦 忽-忽~';
    else if (bird.name.includes('斑鸠')) sound = '低沉温柔 古古-古古 咕咕~';

    setSingingText(sound);
    setTimeout(() => {
      setIsSinging(false);
    }, 1800);
  };

  return (
    <div id="page-avifauna-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Introductions & list */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <Twitter className="w-3.5 h-3.5 text-warm-sage" />
            <span>百鸟争鸣 · 都市生态繁衍图谱</span>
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

          {/* Quick interactive Selector */}
          <div className="mt-8 grid grid-cols-2 gap-2">
            {BIRDS.map((b) => {
              const isSelected = b.name === selectedBirdName;
              return (
                <button
                  key={b.name}
                  id={`bird-btn-${b.name.replace(/\s+/g, '')}`}
                  onClick={() => setSelectedBirdName(b.name)}
                  className={`p-3 rounded-sm border text-left cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                      : 'bg-white hover:bg-warm-badge text-warm-dark border-warm-border'
                  }`}
                >
                  <h4 className={`text-[9px] uppercase font-bold mb-0.5 tracking-wider ${isSelected ? 'text-warm-badge' : 'text-warm-sage'}`}>
                    {b.category.split(' ')[1] || '鸣禽'}
                  </h4>
                  <span className="text-xs sm:text-sm font-bold">{b.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-warm-sage font-serif italic mt-6 lg:mt-0">
          “高榕枝间百鸟翻飞，鸣叫之音穿林拂叶而来，古木生清气。”
        </p>
      </div>

      {/* Right Column: Immersive Bird Call soundbox */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedBirdName}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.18 }}
            className="flex-1 flex flex-col justify-between"
          >
            <div>
              {/* Species identity */}
              <div className="flex items-start justify-between gap-4 border-b border-warm-border pb-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-warm-dark">{bird.name}</h3>
                  <p className="text-[10px] sm:text-xs text-warm-sage font-sans mt-0.5 font-bold uppercase tracking-wider">{bird.category}</p>
                </div>
                <div className="p-2.5 bg-white text-warm-dark rounded border border-warm-border shadow-xs">
                  <Twitter className="w-5 h-5 animate-bounce text-warm-sage" />
                </div>
              </div>

              {/* Dynamic Songbird Image Block */}
              <div className="mt-4 aspect-[21/9] w-full rounded-sm border border-warm-border overflow-hidden relative bg-white p-0.5 shadow-2xs">
                <img
                  src={bird.name === '白头鹎'
                    ? "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?auto=format&fit=crop&w=600&q=80"
                    : bird.name === '长尾缝叶莺'
                      ? "https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&w=600&q=80"
                      : bird.name === '画眉鸟'
                        ? "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=600&q=80"
                        : "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80"
                  }
                  alt={bird.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xs grayscale select-none hover:grayscale-0 transition-all duration-750 ease-in-out"
                />
              </div>

              {/* Taxonomy list */}
              <div className="mt-5 space-y-3">
                <div className="bg-white p-3 rounded-sm border border-warm-border shadow-xs">
                  <span className="text-[9px] text-warm-sage uppercase font-mono font-bold tracking-wider">
                    飞栖习性 / Life Habit
                  </span>
                  <p className="text-xs text-warm-dark/95 mt-1 leading-normal font-sans font-medium">
                    {bird.habit}
                  </p>
                </div>

                <div className="bg-white p-3.5 rounded-sm border border-warm-border shadow-xs">
                  <span className="text-[9px] text-warm-sage uppercase font-mono font-bold tracking-wider">
                    外貌生态特征 / Biological Silhouette
                  </span>
                  <p className="text-xs text-warm-dark/80 mt-1 leading-relaxed font-sans">
                    {bird.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Simulated interactive Sound Caller widget */}
            <div className="mt-8 p-4 bg-white rounded border border-warm-border">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-warm-dark font-serif">自然鸣音模拟 · 听听声音</h4>
                  <p className="text-[10px] text-warm-sage mt-0.5">点击播放模拟大树林深处的鸣叫拟音</p>
                </div>
                <button
                  id="birdcall-sing-btn"
                  onClick={handleSing}
                  disabled={isSinging}
                  className={`p-2 rounded-full cursor-pointer transition-colors border ${
                    isSinging ? 'bg-warm-accent text-white border-warm-accent' : 'bg-warm-dark hover:bg-warm-dark/95 text-white border-warm-dark shadow-xs'
                  }`}
                >
                  <Music className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Interactive Sing wave response */}
              <div className="mt-3.5 h-12 bg-warm-panel rounded border border-warm-border flex items-center justify-center relative overflow-hidden px-4">
                {isSinging ? (
                  <motion.p
                    initial={{ scale: 0.95 }}
                    animate={{ scale: [1, 1.05, 1] }}
                    className="text-xs font-serif font-bold text-warm-dark tracking-wider z-10"
                  >
                    {singingText}
                  </motion.p>
                ) : (
                  <p className="text-xs text-warm-sage font-sans z-10 font-medium">
                    等待唤醒... 点击音响播放
                  </p>
                )}

                {/* Simulated equalizer spikes */}
                {isSinging && (
                  <div className="absolute inset-x-0 bottom-0 top-0 opacity-15 flex justify-between items-end">
                    {Array.from({ length: 15 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: ['10%', '90%', '20%', '80%', '10%'] }}
                        transition={{
                          duration: 0.5 + Math.random() * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="w-1.5 bg-warm-dark rounded-t-xs"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
