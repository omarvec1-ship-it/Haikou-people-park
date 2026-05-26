/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { PageInfo } from '../types';
import { Leaf, Sun, Wind, Volume2, VolumeX, ArrowRight, Sparkles } from 'lucide-react';

interface PageHomeProps {
  info: PageInfo;
  onNavigate: (id: any) => void;
}

export default function PageHome({ info, onNavigate }: PageHomeProps) {
  const [ambientPlay, setAmbientPlay] = React.useState(false);
  const [ambientVolume, setAmbientVolume] = React.useState(50);
  const [currentMetric, setCurrentMetric] = React.useState<'aqi' | 'temp' | 'humidity'>('aqi');

  return (
    <div id="page-home-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Title, Quick Intro, Enter Button */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border"
          >
            <Leaf className="w-3 h-3 text-warm-sage" />
            <span>绿意苍葱 · 都市桃源精选</span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-normal text-warm-dark tracking-tight leading-[1.12]"
          >
            {info.title}
            <span className="block mt-2 text-2xl sm:text-3xl text-warm-sage italic font-serif font-normal">{info.subtitle}</span>
          </motion.h2>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base text-warm-dark font-serif italic mt-6 leading-relaxed border-l border-warm-dark pl-4"
          >
            {info.tagline}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-warm-dark/80 mt-4 leading-relaxed font-sans"
          >
            {info.description}
          </motion.p>

          {/* Hero Image Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-6 rounded-sm overflow-hidden border border-warm-border p-1 bg-white shadow-xs"
          >
            <div className="relative aspect-[16/9] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-in-out">
              <img
                src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85"
                alt="海口人民公园百步榕荫道"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-2xs"
              />
              <div className="absolute bottom-2 left-2 bg-warm-dark/85 backdrop-blur-xs text-[9px] uppercase font-mono tracking-widest text-warm-badge px-2 py-0.5 rounded-2xs">
                百步榕荫 · Walk of Banyans
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dynamic CTA */}
        <div className="mt-8 pt-6 border-t border-warm-border">
          <p className="text-xs text-warm-sage mb-4 font-serif italic">“百步榕荫下，半日忘红尘”</p>
          <motion.button
            id="home-cta-btn"
            whileHover={{ y: -1 }}
            whileTap={{ y: 0 }}
            onClick={() => onNavigate('history')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-warm-dark text-white font-sans text-xs uppercase tracking-widest font-bold border border-warm-dark hover:bg-warm-dark/95 shadow-xs cursor-pointer transition-all duration-350"
          >
            <span>开启海口十景漫游</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>

      {/* Right Column: Immersive Interactive Widget (Environmental Dashboard & Ambient Soundscape player) */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-8 bg-warm-panel text-warm-dark rounded border border-warm-border relative overflow-hidden shadow-xs">
        
        {/* Header of widget */}
        <div className="flex items-center justify-between mb-6 z-10">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-warm-dark animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-warm-dark font-semibold">公园实时健康监测</span>
          </div>
          <span className="text-[10px] text-warm-sage font-mono">微型生态仪 v2.4</span>
        </div>

        {/* Metric Selector Widget */}
        <div className="mb-6 z-10">
          <div className="grid grid-cols-3 gap-1 bg-white p-0.5 rounded border border-warm-border">
            <button
              id="metric-aqi"
              onClick={() => setCurrentMetric('aqi')}
              className={`py-1.5 px-1 rounded-sm text-center text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer ${
                currentMetric === 'aqi' ? 'bg-warm-dark text-white' : 'text-warm-sage hover:text-warm-dark'
              }`}
            >
              空气指数 (AQI)
            </button>
            <button
              id="metric-temp"
              onClick={() => setCurrentMetric('temp')}
              className={`py-1.5 px-1 rounded-sm text-center text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer ${
                currentMetric === 'temp' ? 'bg-warm-dark text-white' : 'text-warm-sage hover:text-warm-dark'
              }`}
            >
              微观温度 (℃)
            </button>
            <button
              id="metric-humidity"
              onClick={() => setCurrentMetric('humidity')}
              className={`py-1.5 px-1 rounded-sm text-center text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer ${
                currentMetric === 'humidity' ? 'bg-warm-dark text-white' : 'text-warm-sage hover:text-warm-dark'
              }`}
            >
              相对湿度 (%)
            </button>
          </div>

          <div className="mt-4 p-5 rounded bg-white border border-warm-border flex items-center justify-between">
            <div>
              <p className="text-xs text-warm-sage">
                {currentMetric === 'aqi' && '城市森林空气过滤器'}
                {currentMetric === 'temp' && '群榕遮蔽，较市区稍低其凉自生'}
                {currentMetric === 'humidity' && '双湖润养润肺常新'}
              </p>
              <h4 className="text-2xl font-serif font-bold mt-2 text-warm-dark flex items-baseline gap-1.5">
                {currentMetric === 'aqi' && <>12 <span className="text-xs font-sans text-warm-sage font-medium">优极 (Excellent)</span></>}
                {currentMetric === 'temp' && <>26.4 <span className="text-xs font-sans text-warm-sage font-medium">℃ 舒适清爽</span></>}
                {currentMetric === 'humidity' && <>78 <span className="text-xs font-sans text-warm-sage font-medium">% 滋润微雨</span></>}
              </h4>
            </div>
            <div className="p-2 bg-warm-panel rounded-full text-warm-dark border border-warm-border">
              {currentMetric === 'aqi' && <Wind className="w-6 h-6 animate-spin-slow" />}
              {currentMetric === 'temp' && <Sun className="w-6 h-6 animate-pulse" />}
              {currentMetric === 'humidity' && <Leaf className="w-6 h-6" />}
            </div>
          </div>
        </div>

        {/* Ambient Soundscape Player Emulator */}
        <div className="p-5 rounded bg-white border border-warm-border z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h5 className="text-xs font-bold text-warm-dark font-serif">林涧湖光 · 海口自然声场</h5>
              <p className="text-[10px] text-warm-sage mt-0.5">利用白榕树、双湖涛声与画眉重组的极简音频环境</p>
            </div>
            <button
              id="ambient-play-toggle"
              onClick={() => setAmbientPlay(!ambientPlay)}
              className={`p-2 rounded-full cursor-pointer border transition-colors ${
                ambientPlay ? 'bg-warm-dark text-white border-warm-dark' : 'bg-warm-panel text-warm-dark border-warm-border hover:bg-warm-badge'
              }`}
            >
              {ambientPlay ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Moving soundwaves visualizer */}
          <div className="h-10 flex items-end gap-1 px-1.5 pb-1 bg-warm-panel rounded overflow-hidden border border-warm-border">
            {Array.from({ length: 24 }).map((_, i) => {
              const baseHeight = [20, 45, 60, 30, 75, 40, 85, 55, 25, 90, 65, 35, 50, 70, 80, 45, 60, 30, 20, 40, 85, 30, 70, 15];
              return (
                <motion.div
                  key={i}
                  animate={ambientPlay ? {
                    height: [`${baseHeight[i % baseHeight.length] * 0.4}%`, `${baseHeight[i % baseHeight.length]}%`, `${baseHeight[i % baseHeight.length] * 0.2}%`, `${baseHeight[i % baseHeight.length] * 0.4}%`],
                  } : { height: '8%' }}
                  transition={{
                    duration: 1.2 + (i % 5) * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`flex-1 rounded-sm ${ambientPlay ? 'bg-warm-dark' : 'bg-warm-sage/20'}`}
                />
              );
            })}
          </div>

          {isOpenVolumeBar(ambientPlay, ambientVolume, setAmbientVolume)}
        </div>
      </div>
    </div>
  );
}

function isOpenVolumeBar(ambientPlay: boolean, volume: number, setVolume: (v: number) => void) {
  if (!ambientPlay) return null;
  return (
    <div className="mt-3 flex items-center gap-3">
      <span className="text-[10px] text-warm-sage font-mono">声量</span>
      <input
        type="range"
        id="ambient-volume-slider"
        min="0"
        max="100"
        value={volume}
        onChange={(e) => setVolume(Number(e.target.value))}
        className="flex-1 accent-warm-dark h-1 rounded bg-warm-panel outline-none cursor-pointer"
      />
      <span className="text-[10px] text-warm-sage font-mono w-6 text-right">{volume}%</span>
    </div>
  );
}
