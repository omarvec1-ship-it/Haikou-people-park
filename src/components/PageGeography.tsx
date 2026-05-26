/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageInfo } from '../types';
import { Landmark, Navigation2, ThermometerSun, TreeDeciduous } from 'lucide-react';

interface GeoSector {
  id: string;
  name: string;
  altitude: string;
  shade: string;
  density: string;
  description: string;
}

const GEOGRAPHY_SECTORS: GeoSector[] = [
  {
    id: 'hilltop',
    name: '大角山山顶纪念碑主台',
    altitude: '海拔 28.5 米 (海口市区陆地最高点之一)',
    shade: '30% (高旷、阳光较直照)',
    density: '45% (边缘长青松柏林环抱)',
    description: '大角山山顶比较开阔平坦，是纪念碑巍然耸立之处。这里四周绿树合围，俯拍可穿透林冠，看到远方繁华的海口市中心，具有极佳的高空透视感。'
  },
  {
    id: 'stairs',
    name: '南麓石阶攀山林荫幽径',
    altitude: '海拔 8.0 - 24.0 米 (爬升坡度约 25°)',
    shade: '95% (烈日难侵，古大榕树遮天蔽日)',
    density: '90% (灌木、蕨类与百年大榕树立体共生)',
    description: '攀山小道共计120级阶梯，两侧古木交错、藤萝垂挂，清风拂面极其凉爽。每隔二十步设有一处避暑小石凳，是市民登山漫游的核心林廊。'
  },
  {
    id: 'waterside',
    name: '西湖水榭九曲折桥驳岸',
    altitude: '海拔 3.2 米 (亲水低洼台地)',
    shade: '80% (以垂柳、凤凰木与遮阳水榭亭阁为主)',
    density: '60% (荷花挺水植物与人工景观绿化)',
    description: '位于大角山西侧脚下，是公园水循环的最核心处。岸边斜生凤凰木伸向湖心，高处的榕根和底部的湿生灌木交织，形成了独特的亲润微观水岸生境。'
  },
  {
    id: 'square',
    name: '革命烈士纪念馆纪念广场',
    altitude: '海拔 14.5 米 (中层微台地)',
    shade: '50% (主要被椰树树荫碎金洒地，纪念活动主场区)',
    density: '50% (红千层、木棉及花灌木点缀)',
    description: '广场地面平铺着高硬度暗色花岗岩，与烈士浮雕墙相得益彰。两旁整齐排开高达15米的大王椰子，高耸挺拔代表革命先烈的巍然忠骨，庄严肃穆。'
  }
];

interface PageGeographyProps {
  info: PageInfo;
}

export default function PageGeography({ info }: PageGeographyProps) {
  const [selectedGeoId, setSelectedGeoId] = React.useState<string>(GEOGRAPHY_SECTORS[0].id);

  const sector = GEOGRAPHY_SECTORS.find((s) => s.id === selectedGeoId) || GEOGRAPHY_SECTORS[0];

  return (
    <div id="page-geography-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Geographical outline */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <Navigation2 className="w-3.5 h-3.5 text-warm-sage rotate-45" />
            <span>角山耸翠 · 海口市中心难得之高岗地貌</span>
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
          <div className="mt-8 space-y-2">
            {GEOGRAPHY_SECTORS.map((s) => {
              const isSelected = s.id === selectedGeoId;
              return (
                <button
                  key={s.id}
                  id={`geo-btn-${s.id}`}
                  onClick={() => setSelectedGeoId(s.id)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-sm border text-left cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                      : 'bg-white hover:bg-warm-panel text-warm-dark border-warm-border'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold font-serif">{s.name}</span>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded-sm uppercase tracking-wider ${isSelected ? 'bg-warm-badge text-warm-accent' : 'bg-warm-panel text-warm-sage'}`}>
                    {s.altitude.split(' ')[1] || '高程'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-warm-sage font-serif italic mt-6 lg:mt-0">
          大角山属于古琼州盆地中部的微型火山构造高地，在长期雨水侵蚀和植被覆盖下，土质肥沃，利于百年老树生长。
        </p>
      </div>

      {/* Right Column: Interactive Geographical Stats dashboard & SVG mountain representation */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs justify-between">
        <div>
          <h3 className="text-xs uppercase tracking-widest font-bold text-warm-dark font-sans mb-4 flex items-center gap-2">
            <Landmark className="w-3.5 h-3.5 text-warm-dark" />
            <span>三维地形特写及林分测定数据</span>
          </h3>
          <p className="text-xs text-warm-sage mb-6 leading-normal font-sans">
            选中左侧的子版块，下方将即时计算并模拟大角山高度、郁闭度及植被立体群落特征。
          </p>

          {/* Topographic Visual mountain schema */}
          <div className="h-32 bg-white rounded border border-warm-border relative overflow-hidden flex items-end shadow-xs">
            <div className="absolute inset-x-0 top-3 text-[9px] text-warm-sage font-mono text-center tracking-widest uppercase">
              大角山剖面斜角指示 (Elevation Profile)
            </div>

            {/* Simulated mountain peak lines using SVG inside div */}
            <svg viewBox="0 0 100 35" className="w-full h-full opacity-65 text-warm-sage/30 fill-warm-badge/40 pointer-events-none absolute bottom-0">
              <path d="M0,35 Q20,30 40,8 T50,5 Q60,5 70,18 Q85,28 100,35 Z" stroke="currentColor" strokeWidth="1.2" />
              <path d="M0,35 Q15,32 30,22 T52,9 Q65,9 74,22 Q88,30 100,35 Z" stroke="currentColor" strokeWidth="0.6" className="opacity-40" />
            </svg>

            {/* Rotating tracker spot indicating selected region height level */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedGeoId}
                initial={{ transform: 'translateY(15px) scale(0)', opacity: 0 }}
                animate={{ transform: 'translateY(0px) scale(1)', opacity: 1 }}
                exit={{ transform: 'translateY(15px) scale(0)', opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                style={{
                  position: 'absolute',
                  left: selectedGeoId === 'hilltop' ? '50%' : selectedGeoId === 'stairs' ? '35%' : selectedGeoId === 'waterside' ? '12%' : '75%',
                  bottom: selectedGeoId === 'hilltop' ? '30px' : selectedGeoId === 'stairs' ? '22px' : selectedGeoId === 'waterside' ? '8px' : '15px'
                }}
                className="w-3.5 h-3.5 bg-warm-dark rounded-full border border-white flex items-center justify-center -ml-1.5 -mb-1.5 shadow-md z-10"
              >
                <div className="w-1 h-1 bg-white rounded-full animate-ping" />
              </motion.div>
            </AnimatePresence>

            <span className="absolute bottom-2 left-3 font-mono text-[9px] text-warm-sage uppercase">西湖水面 (West)</span>
            <span className="absolute bottom-2 right-3 font-mono text-[9px] text-warm-sage uppercase">东湖水域 (East)</span>
          </div>
        </div>

        {/* Detailed stats sheet */}
        <div className="mt-6 flex-1 bg-white p-5 rounded border border-warm-border flex flex-col justify-between shadow-xs">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedGeoId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="flex-1 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xs uppercase font-mono text-warm-dark tracking-wider font-bold">
                  {sector.name} · 地形剖析
                </h4>

                {/* Grid data */}
                <div className="grid grid-cols-3 gap-1.5 mt-4">
                  <div className="bg-warm-panel p-3 rounded-sm border border-warm-border flex flex-col text-center shadow-2xs">
                    <span className="text-[9px] text-warm-sage font-mono uppercase">绝对高程</span>
                    <span className="text-[11px] sm:text-xs font-bold text-warm-dark mt-1 truncate">
                      {sector.altitude.split(' ')[1]}
                    </span>
                  </div>
                  <div className="bg-warm-panel p-3 rounded-sm border border-warm-border flex flex-col text-center shadow-2xs">
                    <span className="text-[9px] text-warm-sage font-mono uppercase flex items-center justify-center gap-1">
                      <ThermometerSun className="w-3 h-3 text-warm-accent" />
                      郁闭覆率
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold text-warm-dark mt-1">
                      {sector.shade.split(' ')[0]}
                    </span>
                  </div>
                  <div className="bg-warm-panel p-3 rounded-sm border border-warm-border flex flex-col text-center shadow-2xs">
                    <span className="text-[9px] text-warm-sage font-mono uppercase flex items-center justify-center gap-1">
                      <TreeDeciduous className="w-3 h-3 text-warm-sage" />
                      林分密度
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold text-warm-dark mt-1">
                      {sector.density.split(' ')[0]}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-warm-dark/80 leading-relaxed mt-4 font-normal font-sans">
                  {sector.description}
                </p>
              </div>

              {/* Geo summary note */}
              <div className="mt-5 pt-3.5 border-t border-warm-border text-[9px] text-warm-sage font-mono flex items-center justify-between">
                <span>坐标：110.332°E, 20.031°N</span>
                <span>地层：火山基质红壤</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
