/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { PageInfo } from '../types';
import { Music, Radio, Smile, Waves, Sparkles } from 'lucide-react';

interface FolkInstrument {
  id: string;
  name: string;
  className: string;
  timbre: string;
  onomatopoeia: string;
  description: string;
}

const DISCOVERED_INSTRUMENTS: FolkInstrument[] = [
  {
    id: 'yehu',
    name: '琼州椰胡',
    className: 'border-amber-300 bg-amber-500/10 text-amber-800',
    timbre: '高亢、圆润带有些许海风微咸的沙哑感，是琼剧的主弦乐。',
    onomatopoeia: '咿咿~呀呀~ 丝弦幽弦',
    description: '采用海口本地产椰子壳制作为琴筒，桐木作面板，马尾和贝壳作弓，是带有鲜明生态智慧的乐器。'
  },
  {
    id: 'zhudi',
    name: '南国竹笛',
    className: 'border-emerald-300 bg-emerald-500/10 text-emerald-800',
    timbre: '灵动、清越、悠长，宛如落日余晖里摇曳的修竹。',
    onomatopoeia: '嘀嘀~呜呜~ 绿野微雨',
    description: '采用海南特产的小石竹钻孔烤制，其音调能完美模拟园林深处百鸟争飞的幽深欢啼。'
  },
  {
    id: 'tongluo',
    name: '戏曲铜锣',
    className: 'border-yellow-400 bg-yellow-500/10 text-yellow-850',
    timbre: '脆亮、威风、震天，常用于伴奏中的重音部分，渲染戏剧氛围。',
    onomatopoeia: '匡才！台！折折锣鼓',
    description: '海口路边老宅老阿公们最爱的打击板，一锣定乾坤，往往标志着一段精彩琼戏故事的高潮到来。'
  },
  {
    id: 'yueqin',
    name: '赏心月琴',
    className: 'border-rose-300 bg-rose-500/10 text-rose-800',
    timbre: '颗粒感强、骨感、清脆剔透、如珍珠滚落在白瓷盘中。',
    onomatopoeia: '叮叮~咚咚~ 琴丝弄弦',
    description: '外形如满月般团圆的弹拨乐器，配合老爸茶香，是热带榕荫下午茶时光最雅致的心灵疗愈。'
  }
];

interface PageLifeProps {
  info: PageInfo;
}

export default function PageLife({ info }: PageLifeProps) {
  const [activeInstId, setActiveInstId] = React.useState<string>(DISCOVERED_INSTRUMENTS[0].id);
  const [clickCount, setClickCount] = React.useState(0);
  const [pulseWave, setPulseWave] = React.useState(false);

  const instDetail = DISCOVERED_INSTRUMENTS.find((i) => i.id === activeInstId) || DISCOVERED_INSTRUMENTS[0];

  const handleTriggerPlay = (id: string) => {
    setActiveInstId(id);
    setClickCount((p) => p + 1);
    setPulseWave(true);
    setTimeout(() => {
      setPulseWave(false);
    }, 600);
  };

  return (
    <div id="page-life-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Introductions & Social context */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <Radio className="w-3.5 h-3.5 text-warm-sage" />
            <span>椰风曲艺 · 海口市民生活的温情底色</span>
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

          {/* Citizen social squares info */}
          <div className="mt-6 p-4 bg-white rounded border border-warm-border flex items-start gap-3 shadow-xs">
            <Smile className="w-4 h-4 text-warm-sage shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-warm-dark font-serif">老爸茶与棋局阵</h4>
              <p className="text-[11px] text-warm-sage mt-1 leading-normal font-sans">
                老爸茶是海南本地特有的饮茶文化的亲切代称。三四点钟，公园大树下的铁板桌上，红茶配上一碟香喷喷的菠萝包，长者们聚精会神对弈方寸棋盘。
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs text-warm-sage font-serif italic mt-6 lg:mt-0">
          “世事如棋两局局，琴吹椰风一曲曲。大榕树下，市井百态，胜得万千浮华。”
        </p>
      </div>

      {/* Right Column: Mini Chinese orchestra visual soundboard board */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs justify-between">
        <div>
          <h3 className="text-xs uppercase tracking-widest font-bold text-warm-dark font-sans flex items-center gap-2 mb-4">
            <Music className="w-3.5 h-3.5 text-warm-dark shrink-0" />
            <span>琼剧民间非遗乐器 · 模拟律动吹敲盘</span>
          </h3>
          <p className="text-xs text-warm-sage mb-6 leading-normal font-sans">
            点击下方乐器标志，即可在显示屏实时触发独特的波形反应和非遗器乐特征描述。
          </p>

          {/* Interactive buttons Grid */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {DISCOVERED_INSTRUMENTS.map((inst) => {
              const isActive = inst.id === activeInstId;
              return (
                <button
                  key={inst.id}
                  id={`instrument-btn-${inst.id}`}
                  onClick={() => handleTriggerPlay(inst.id)}
                  className={`p-3 rounded-sm border text-center transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                      : 'bg-white hover:bg-warm-badge border-warm-border text-warm-dark'
                  }`}
                >
                  <span className={`text-[8px] font-mono block mb-1 uppercase tracking-wider ${isActive ? 'text-warm-badge' : 'text-warm-sage'}`}>
                    {isActive ? '正在演奏' : 'Click to play'}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold">{inst.name}</h4>
                </button>
              );
            })}
          </div>

          {/* Dynamic screen displaying wave notes & data */}
          <div className="bg-white border border-warm-border text-warm-dark p-5 rounded relative overflow-hidden flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between border-b border-warm-border pb-2 mb-3">
                <span className="text-[9px] font-mono uppercase tracking-wider text-warm-sage">音色鉴别仪 (Oscilloscope)</span>
                <span className="text-[9px] text-warm-sage uppercase font-mono">
                  触击次数: {clickCount}
                </span>
              </div>

              <h4 className="text-sm font-serif font-bold text-warm-dark">
                【{instDetail.name}】鸣响拟音板
              </h4>

              <div className="mt-3 bg-warm-panel p-2.5 rounded-sm border border-warm-border">
                <motion.p
                  key={activeInstId + clickCount}
                  animate={pulseWave ? { y: [-2, 0] } : {}}
                  className="text-xs font-serif font-bold text-warm-dark tracking-wide text-center italic"
                >
                  「 {instDetail.onomatopoeia} 」
                </motion.p>
              </div>

              <p className="text-[11px] sm:text-xs text-warm-dark/80 mt-4 leading-relaxed pl-2 border-l border-warm-accent">
                <span className="font-bold text-warm-dark font-serif">音色：</span>
                {instDetail.timbre}
              </p>
            </div>

            {/* Scientific details */}
            <div className="mt-6 pt-4 border-t border-warm-border flex items-center justify-between text-[10px] text-warm-sage font-mono">
              <span className="leading-normal line-clamp-1">{instDetail.description}</span>
              <Sparkles className="w-3 h-3 text-warm-accent shrink-0 animate-spin-slow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
