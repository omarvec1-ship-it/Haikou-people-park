/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageInfo } from '../types';
import { BOTANY } from '../data/parkData';
import { TreePine, Palmtree, Sparkles, Droplet, Heart, Shield } from 'lucide-react';

// Map icon names from data to Lucide icons
const iconMap: Record<string, any> = {
  TreePine: TreePine,
  Palmtree: Palmtree,
  Sparkles: Sparkles,
};

interface PageFloraProps {
  info: PageInfo;
}

export default function PageFlora({ info }: PageFloraProps) {
  const [selectedBotany, setSelectedBotany] = React.useState<string>(BOTANY[0].name);
  const [waterCount, setWaterCount] = React.useState(0);
  const [isWatering, setIsWatering] = React.useState(false);

  const specimen = BOTANY.find((b) => b.name === selectedBotany) || BOTANY[0];
  const DisplayIcon = iconMap[specimen.iconName] || TreePine;

  const handleWater = () => {
    setIsWatering(true);
    setWaterCount((prev) => prev + 1);
    setTimeout(() => {
      setIsWatering(false);
    }, 800);
  };

  return (
    <div id="page-flora-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Introductions & Tree selection rail */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <TreePine className="w-3.5 h-3.5 text-warm-sage" />
            <span>百载榕荫 · 古木名木生态档案</span>
          </span>

          <h2 className="font-serif text-3xl sm:text-4.5xl font-normal text-warm-dark tracking-tight leading-[1.12]">
            {info.title}
            <span className="block mt-2 text-2xl text-warm-sage italic font-serif font-normal">{info.subtitle}</span>
          </h2>

          <p className="text-sm font-serif italic text-warm-dark/95 mt-5 leading-relaxed pl-4 border-l border-warm-dark">
            {info.tagline}
          </p>

          {/* Plant list selectors */}
          <div className="mt-8 grid grid-cols-2 gap-2">
            {BOTANY.map((b) => {
              const isSelected = b.name === selectedBotany;
              const SpecIcon = iconMap[b.iconName] || TreePine;
              return (
                <button
                  key={b.name}
                  id={`botany-btn-${b.name.replace(/\s+/g, '')}`}
                  onClick={() => setSelectedBotany(b.name)}
                  className={`flex items-center gap-2.5 p-3 rounded-sm border text-left cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                      : 'bg-white hover:bg-warm-badge text-warm-dark border-warm-border'
                  }`}
                >
                  <SpecIcon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-warm-sage'}`} />
                  <span className="text-xs sm:text-sm font-semibold">{b.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Small nature note */}
        <p className="text-xs text-warm-sage font-serif italic mt-6 lg:mt-0">
          “每一株参天古木，都是岁月的天然记录仪，在椰风和榕荫里，默数时光的脚步。”
        </p>
      </div>

      {/* Right Column: Immersive Botany Specimen Detail Card */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedBotany}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col justify-between"
          >
            <div>
              {/* Header with icon and Latin */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-warm-dark">{specimen.name}</h3>
                  <p className="text-[10px] sm:text-xs text-warm-sage font-mono italic mt-0.5">{specimen.latin}</p>
                </div>
                <div className="p-2.5 bg-white text-warm-dark rounded border border-warm-border shadow-xs">
                  <DisplayIcon className="w-5 h-5 animate-pulse" />
                </div>
              </div>

              {/* Core metrics: age & location */}
              <div className="grid grid-cols-2 gap-2 mt-5">
                <div className="bg-white p-3 rounded-sm border border-warm-border flex flex-col">
                  <span className="text-[9px] text-warm-sage font-mono uppercase tracking-wider">树龄估测</span>
                  <span className="text-sm font-bold text-warm-dark font-mono mt-1">{specimen.age || '重点保水'}</span>
                </div>
                <div className="bg-white p-3 rounded-sm border border-warm-border flex flex-col">
                  <span className="text-[9px] text-warm-sage font-mono uppercase tracking-wider">首要栖居地</span>
                  <span className="text-xs font-semibold text-warm-dark mt-1 truncate">{specimen.location}</span>
                </div>
              </div>

              {/* Specimen image preview */}
              <div className="mt-4 aspect-[21/9] w-full rounded-sm border border-warm-border overflow-hidden relative bg-white p-0.5 shadow-2xs">
                <img
                  src={specimen.name === '百年大榕树'
                    ? "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=600&q=80"
                    : specimen.name === '海南椰子树'
                      ? "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
                      : "https://images.unsplash.com/photo-1520301255226-85d1af4004ec?auto=format&fit=crop&w=600&q=80"
                  }
                  alt={specimen.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xs grayscale select-none hover:grayscale-0 transition-all duration-750 ease-in-out"
                />
              </div>

              {/* Descriptive text */}
              <p className="text-xs sm:text-sm text-warm-dark/85 mt-5 leading-relaxed font-sans">
                {specimen.description}
              </p>

              {/* Characteristic badge */}
              <div className="mt-4 p-3 bg-white rounded border border-warm-border flex gap-2 items-start text-xs text-warm-dark font-medium">
                <Shield className="w-4 h-4 text-warm-sage shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <span className="font-bold text-warm-dark font-serif">生物特性：</span>
                  {specimen.characteristic}
                </p>
              </div>
            </div>

            {/* Interactive feature: Water the tree simulator */}
            <div className="mt-8 pt-5 border-t border-warm-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Heart className="w-3.5 h-3.5 text-warm-sage" />
                <span className="text-xs text-warm-sage font-sans">
                  共同守护生态！今日累计浇水：<strong className="text-warm-dark font-mono font-bold">{waterCount}</strong> 次
                </span>
              </div>

              <motion.button
                id="botany-water-btn"
                whileTap={{ scale: 0.95 }}
                onClick={handleWater}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[10px] uppercase font-bold tracking-widest font-sans border cursor-pointer transition-colors ${
                  isWatering
                    ? 'bg-warm-accent text-white border-warm-accent'
                    : 'bg-warm-dark hover:bg-warm-dark/95 text-white border-warm-dark shadow-xs'
                }`}
              >
                <Droplet className={`w-3.5 h-3.5 ${isWatering ? 'animate-bounce' : ''}`} />
                <span>{isWatering ? '浇水中...' : '生态灌溉'}</span>
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
