/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageInfo } from '../types';
import { TIMELINE } from '../data/parkData';
import { Award, Calendar, ChevronRight, ShieldAlert, Sparkles } from 'lucide-react';

interface PageHistoryProps {
  info: PageInfo;
}

export default function PageHistory({ info }: PageHistoryProps) {
  const [selectedYear, setSelectedYear] = React.useState<string>(TIMELINE[0].year);

  const selectedEvent = TIMELINE.find((t) => t.year === selectedYear) || TIMELINE[0];

  return (
    <div id="page-history-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Introductions & monument visualizer */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <Award className="w-3 h-3 text-warm-sage" />
            <span>丰碑纪往 · 琼崖二十三年红旗不倒</span>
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
        </div>

        {/* Minimal styled Monument SVG Backdrop */}
        <div className="mt-8 p-4 bg-white rounded border border-warm-border relative overflow-hidden flex items-center gap-4 shadow-xs">
          <div className="w-14 h-14 rounded-sm bg-warm-dark flex items-center justify-center text-white shrink-0">
            {/* Monument SVG line art icon */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
              <path d="M12 2L9 22H15L12 2Z" />
              <path d="M4 22H20" />
              <circle cx="12" cy="7" r="1.5" fill="white" />
            </svg>
          </div>
          <div>
            <h4 className="text-xs font-bold text-warm-dark font-serif">解放海南纪念碑规格</h4>
            <p className="text-[11px] text-warm-sage mt-1 leading-normal font-sans">
              高24米，顶端塑有红旗与五角星，碑身正面镌刻有朱德元帅亲笔题写的“海南人民解放纪念碑”九个大字。
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Beautiful Interactive Milestone Timeline */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs">
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="w-3.5 h-3.5 text-warm-dark" />
          <h3 className="text-xs uppercase tracking-widest font-bold text-warm-dark font-sans">峥嵘岁月 · 公园编年简断</h3>
        </div>

        {/* Timeline Axis Selector */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 mb-6">
          {TIMELINE.map((item) => {
            const isSelected = item.year === selectedYear;
            return (
              <button
                key={item.year}
                id={`timeline-year-${item.year}`}
                onClick={() => setSelectedYear(item.year)}
                className={`py-1.5 px-1 rounded-sm text-xs font-mono font-bold text-center transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-warm-dark text-white border-warm-dark'
                    : 'bg-white hover:bg-warm-badge text-warm-sage border-warm-border'
                }`}
              >
                {item.year}
              </button>
            );
          })}
        </div>

        {/* Event Detail Display Card with Slide Animation */}
        <div className="flex-1 bg-white p-5 rounded border border-warm-border flex flex-col justify-between shadow-xs">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedYear}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18 }}
              className="flex-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5 text-[10px] text-warm-sage font-bold font-mono uppercase tracking-wider mb-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-warm-accent" />
                  <span>历史重大时刻 · {selectedEvent.year}</span>
                </div>
                <h4 className="text-base font-serif font-bold text-warm-dark mt-1 leading-normal">
                  {selectedEvent.title}
                </h4>
                <p className="text-xs sm:text-sm text-warm-dark/80 mt-3 leading-relaxed font-sans">
                  {selectedEvent.details}
                </p>
              </div>

              {/* Decorative timeline quote */}
              <div className="mt-6 pt-4 border-t border-warm-border flex items-center justify-between text-[10px] text-warm-sage font-mono uppercase tracking-wider">
                <span>琼崖革命编年史料</span>
                <span className="flex items-center gap-1 text-warm-dark font-sans font-bold hover:underline">
                  点击上方年份查看其它阶段 <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
