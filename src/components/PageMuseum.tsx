/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageInfo } from '../types';
import { Award, ShieldCheck, Footprints, Eye, Layers } from 'lucide-react';

interface Relic {
  id: string;
  name: string;
  period: string;
  summary: string;
  significance: string;
}

const HISTORIC_RELICS: Relic[] = [
  {
    id: 'flag',
    name: '琼崖纵队战旗 (特制军红大旗)',
    period: '20世纪30-45年代',
    summary: '这面褪水的战旗在五指山热带丛林的连年烽火中飘扬，象征着琼崖独立纵队在一无外援、二无退路的艰苦环境下，孤岛奋战，创造了“二十三年红旗不倒”的军事史奇迹。',
    significance: '红旗不倒不仅是战场的军印，更是海口代代相传、面对困局百折不挠的琼州脊梁信仰。'
  },
  {
    id: 'boat',
    name: '先锋抗战木帆船模型 (渡海先锋号)',
    period: '1950年4月 (海南解放前夜)',
    summary: '1950年春，中国人民解放军英勇的先锋战士，在大同路、白榕堤后卫的炮火支援下，依靠传统的木结构风力水手帆船，在夜幕笼罩里横渡波涛汹涌的琼州海峡，抢滩临高角和海口老湾。',
    significance: '这只木帆船记录了中国解放战争史上罕有的、突破现代化立体防御钢垒的“木船克铁舰”海战。'
  },
  {
    id: 'bag',
    name: '冯白驹将军随身战斗图包与指南针',
    period: '1940-1950年左右',
    summary: '冯白驹被公认为“琼崖人民的领袖”。这只用牛皮缝缝补补的图包，陪伴他撰写出了《琼崖抗日游击战争的战略问题》等核心思想纲领，指导了数万名海口游击军。',
    significance: '彰显了老一辈无产阶级革命家极其艰苦朴素的生活作风和卓越高超的游击战争指挥智慧。'
  }
];

interface PageMuseumProps {
  info: PageInfo;
}

export default function PageMuseum({ info }: PageMuseumProps) {
  const [selectedRelicId, setSelectedRelicId] = React.useState<string>(HISTORIC_RELICS[0].id);
  const [isMagnified, setIsMagnified] = React.useState(false);

  const relic = HISTORIC_RELICS.find((r) => r.id === selectedRelicId) || HISTORIC_RELICS[0];

  return (
    <div id="page-museum-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Explanatory summary */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <ShieldCheck className="w-3.5 h-3.5 text-warm-sage" />
            <span>红旗不倒 · 琼崖革命独立纪念特展</span>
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

          {/* Relic Switch Tabs */}
          <div className="mt-8 space-y-2">
            {HISTORIC_RELICS.map((item) => {
              const isSelected = item.id === selectedRelicId;
              return (
                <button
                  key={item.id}
                  id={`relic-tab-${item.id}`}
                  onClick={() => {
                    setSelectedRelicId(item.id);
                    setIsMagnified(false);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-sm border text-left cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                      : 'bg-white hover:bg-warm-badge text-warm-dark border-warm-border'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-sm flex items-center justify-center font-bold text-xs ${
                      isSelected ? 'bg-warm-badge text-warm-accent' : 'bg-warm-panel text-warm-sage border border-warm-border'
                    }`}>
                      {item.id === 'flag' ? '旗' : item.id === 'boat' ? '船' : '包'}
                    </div>
                    <div>
                      <h4 className={`text-xs sm:text-sm font-bold font-serif ${isSelected ? 'text-white' : 'text-warm-dark'}`}>
                        {item.name}
                      </h4>
                      <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-warm-badge' : 'text-warm-sage'}`}>{item.period}</p>
                    </div>
                  </div>
                  <Layers className={`w-4 h-4 ${isSelected ? 'text-warm-badge animate-pulse' : 'text-warm-sage'}`} />
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-warm-sage font-serif italic mt-6 lg:mt-0">
          纪念馆坐落在古松柏环抱中，红柱黄瓦，馆前台阶庄严，年均接待青少年社会研学达二十万人次。
        </p>
      </div>

      {/* Right Column: Interactive Virtual Glass Exhibit Showcase */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs justify-between">
        <div className="flex items-center justify-between border-b border-warm-border pb-4 mb-5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-warm-accent animate-ping" />
            <span className="text-[10px] font-mono tracking-widest text-warm-sage uppercase font-bold">
              一号红色展厅 · 虚拟微缩玻璃橱窗
            </span>
          </div>
          <span className="text-[10px] text-warm-accent font-bold font-mono uppercase tracking-wider">第 I3 级保护舱</span>
        </div>

        {/* Lit Showcase display block */}
        <div className="flex-1 bg-white text-warm-dark p-5 rounded-sm border border-warm-border flex flex-col justify-between shadow-xs">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRelicId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col justify-between"
            >
              <div>
                <span className="text-[9px] font-mono uppercase bg-warm-badge text-warm-accent px-2.2 py-0.5 rounded-sm border border-warm-border font-bold tracking-wider">
                  {relic.period}
                </span>

                <h3 className="text-sm font-serif font-bold text-warm-dark mt-3 leading-normal flex items-center gap-2 border-b border-warm-border pb-2">
                  <Award className="w-4 h-4 text-warm-accent shrink-0 animate-pulse" />
                  {relic.name}
                </h3>

                {/* Relic Historical Image Preview */}
                <div className="mt-4 aspect-[21/9] w-full rounded-sm border border-warm-border overflow-hidden relative bg-white p-0.5 shadow-2xs">
                  <img
                    src={relic.id === 'flag'
                      ? "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&w=600&q=80"
                      : relic.id === 'boat'
                        ? "https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?auto=format&fit=crop&w=600&q=80"
                        : "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80"
                    }
                    alt={relic.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-2xs grayscale select-none hover:grayscale-0 transition-all duration-750 ease-in-out"
                  />
                </div>

                <p className={`text-xs text-warm-dark/80 leading-relaxed mt-4 transition-all duration-350 font-sans ${
                  isMagnified ? 'text-sm bg-warm-panel p-3.5 rounded-sm border border-warm-border text-warm-dark font-medium font-serif italic shadow-inner' : ''
                }`}>
                  {relic.summary}
                </p>
              </div>

              {/* Significance card footer */}
              <div className="mt-6 pt-4 border-t border-warm-border">
                <span className="text-[9px] text-warm-accent font-serif font-bold uppercase tracking-wider">
                  文明传承战史特征 / Strategic Significance:
                </span>
                <p className="text-[11px] text-warm-sage mt-1 leading-normal italic font-serif">
                  {relic.significance}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Interactive tools: Magnifier lens flag button */}
          <div className="mt-6 flex justify-end">
            <button
              id="relic-magnify-btn"
              onClick={() => setIsMagnified(!isMagnified)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-[10px] uppercase tracking-wider font-bold font-sans cursor-pointer transition-colors border ${
                isMagnified
                  ? 'bg-warm-dark text-white border-warm-dark'
                  : 'bg-warm-panel text-warm-dark border-warm-border hover:bg-warm-badge'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{isMagnified ? '退出阅读放大镜' : '开启显微读史镜面'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
