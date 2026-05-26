/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageInfo } from '../types';
import { PHOTO_SPOTS } from '../data/parkData';
import { Camera, Sun, Award, Sliders, Sunset } from 'lucide-react';

type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

interface SeasonSpec {
  id: SeasonId;
  name: string;
  enName: string;
  themeColor: string;
  accentBg: string;
  cssFilterClass: string;
  lightBrief: string;
}

const SEASONS: SeasonSpec[] = [
  {
    id: 'spring',
    name: '暖春 · 晨曦烟萝',
    enName: 'Spring Mist',
    themeColor: 'text-emerald-600',
    accentBg: 'bg-emerald-500/10 border-emerald-200',
    cssFilterClass: 'sepia-[0.15] saturate-[1.15] brightness-[1.02] hue-rotate-[10deg] blur-xs',
    lightBrief: '清柔温和的水雾晨曦，常伴有白榕发嫩芽的嫩绿光斑。'
  },
  {
    id: 'summer',
    name: '盛夏 · 丁达尔圣光',
    enName: 'Summer Beam',
    themeColor: 'text-amber-500',
    accentBg: 'bg-amber-500/10 border-amber-200',
    cssFilterClass: 'saturate-[1.5] contrast-[1.15] brightness-[1.05] contrast-[1.1]',
    lightBrief: '正午强烈林冠漏光，西湖红荷亭亭玉立，凤凰木如红火燎原。'
  },
  {
    id: 'autumn',
    name: '金秋 · 碑影斜辉',
    enName: 'Autumn Silhouette',
    themeColor: 'text-orange-600',
    accentBg: 'bg-orange-500/10 border-orange-250',
    cssFilterClass: 'sepia-[0.35] brightness-[1.02] hue-rotate-[-15deg] saturate-[1.25]',
    lightBrief: '落日金辉横扫大角山纪念碑，石壁泛起厚重古铜底色。'
  },
  {
    id: 'winter',
    name: '清冬 · 椰风暖阳',
    enName: 'Winter Cozy',
    themeColor: 'text-cyan-600',
    accentBg: 'bg-cyan-500/10 border-cyan-200',
    cssFilterClass: 'contrast-[1.15] saturate-[0.85] hue-rotate-[5deg] brightness-[0.98]',
    lightBrief: '澄澈蓝天作为透亮背景，午后夕阳温柔，大王椰挺拔透亮。'
  }
];

interface PageSeasonsProps {
  info: PageInfo;
}

export default function PageSeasons({ info }: PageSeasonsProps) {
  const [activeSeasonId, setActiveSeasonId] = React.useState<SeasonId>('summer');
  const [activeSpotName, setActiveSpotName] = React.useState<string>(PHOTO_SPOTS[0].name);

  const selectedSeason = SEASONS.find((s) => s.id === activeSeasonId) || SEASONS[1];
  const spotDetail = PHOTO_SPOTS.find((p) => p.name === activeSpotName) || PHOTO_SPOTS[0];

  return (
    <div id="page-seasons-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Introductions & Season selection bar */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <Camera className="w-3.5 h-3.5 text-warm-sage" />
            <span>流光四季 · 逐影晨昏植物园摄影名册</span>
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

          {/* Season select matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-8">
            {SEASONS.map((se) => {
              const isActive = se.id === activeSeasonId;
              return (
                <button
                  key={se.id}
                  id={`season-toggle-${se.id}`}
                  onClick={() => setActiveSeasonId(se.id)}
                  className={`py-2 px-1 rounded-sm border text-center transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                      : 'bg-white hover:bg-warm-badge text-warm-dark border-warm-border font-medium'
                  }`}
                >
                  <span className={`text-[8px] uppercase font-mono block opacity-60 mb-0.5 ${isActive ? 'text-warm-badge' : 'text-warm-sage'}`}>{se.enName}</span>
                  <span className="text-xs font-serif">{se.name.split(' · ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected season detail tag */}
        <div className="mt-6 p-4 rounded-sm border border-warm-border bg-white flex items-start gap-3 shadow-xs">
          <Sun className="w-4 h-4 text-warm-sage shrink-0 mt-0.5 animate-spin-slow" />
          <div>
            <h4 className="text-xs font-bold text-warm-dark font-serif">当令气候观测 · {selectedSeason.name}</h4>
            <p className="text-[11px] text-warm-sage mt-1 leading-normal font-sans">
              {selectedSeason.lightBrief}
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Interactive Photo Lens Showcase & description */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sliders className="w-3.5 h-3.5 text-warm-dark" />
            <h3 className="text-xs uppercase tracking-widest font-bold text-warm-dark font-sans">海口摄影师必去四大机位</h3>
          </div>

          {/* Spot switches */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {PHOTO_SPOTS.map((sh) => {
              const ixActive = sh.name === activeSpotName;
              return (
                <button
                  key={sh.name}
                  id={`spot-selector-${sh.name.substring(0, 3)}`}
                  onClick={() => setActiveSpotName(sh.name)}
                  className={`px-3 py-1.5 rounded-sm text-xs font-semibold cursor-pointer transition-all border ${
                    ixActive
                      ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                      : 'bg-white hover:bg-warm-badge text-warm-dark border-warm-border'
                  }`}
                >
                  {sh.name.split('或')[0].substring(0, 6)}
                </button>
              );
            })}
          </div>

          {/* Interactive photo lens viewbox */}
          <div className="relative overflow-hidden rounded-sm border border-warm-border aspect-video bg-warm-dark flex items-center justify-center text-center shadow-inner">
            
            {/* The color layer mapping. We apply selectedSeason.cssFilterClass dynamically */}
            <div className={`absolute inset-0 bg-gradient-to-br from-warm-dark via-warm-sage to-warm-badge transition-all duration-500 opacity-60 ${selectedSeason.cssFilterClass}`} />

            {/* Simulated photographic frames lines overlays */}
            <div className="absolute inset-4 border border-white/10 pointer-events-none flex flex-col justify-between text-white/40 font-mono text-[9px] p-2">
              <div className="flex justify-between">
                <span>RAW 14bit</span>
                <span>F 5.6 · 1/125s</span>
              </div>
              <div className="flex justify-between">
                <span>ISO 100</span>
                <span>55mm</span>
              </div>
            </div>

            {/* Target camera center circle */}
            <div className="absolute w-20 h-20 rounded-full border border-white/10 pointer-events-none flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            </div>

            {/* Watermark texts */}
            <div className="relative z-10 p-5 bg-warm-dark/95 rounded-sm border border-warm-border max-w-[85%] text-left">
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-warm-badge">
                {spotDetail.time}
              </span>
              <h4 className="text-sm font-serif font-bold text-white mt-1">{spotDetail.name}</h4>
              <p className="text-[10px] text-white/80 mt-1 leading-normal line-clamp-1 font-sans">{spotDetail.description}</p>
            </div>
          </div>
        </div>

        {/* Spot descriptions */}
        <div className="mt-5 p-4 bg-white rounded-sm border border-warm-border shadow-xs">
          <div className="flex items-center justify-between border-b border-warm-border pb-2 mb-2.5">
            <span className="text-xs font-bold text-warm-dark font-serif">推荐镜头焦段与构图指南</span>
            <div className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-warm-accent">
              <Sunset className="w-3.5 h-3.5 text-warm-sage" />
              <span>最佳天光系数：{spotDetail.rating} 星阶</span>
            </div>
          </div>
          
          <p className="text-xs text-warm-dark/80 leading-relaxed font-sans">
            <span className="font-bold text-warm-dark font-serif">环境美学：</span>
            {spotDetail.visualVibe}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-2">
            {spotDetail.tags.map((tg) => (
              <span key={tg} className="text-[9px] bg-warm-badge text-warm-accent px-2 py-0.5 rounded-sm font-mono uppercase font-bold tracking-wider border border-warm-border">
                #{tg}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
