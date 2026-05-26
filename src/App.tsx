/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import { PAGES } from './data/parkData';
import Navigation from './components/Navigation';
import PageHome from './components/PageHome';
import PageHistory from './components/PageHistory';
import PageFlora from './components/PageFlora';
import PageLakes from './components/PageLakes';
import PageAvifauna from './components/PageAvifauna';
import PageMuseum from './components/PageMuseum';
import PageLife from './components/PageLife';
import PageGeography from './components/PageGeography';
import PageSeasons from './components/PageSeasons';
import PageGuide from './components/PageGuide';
import { Sparkles, Compass, MapPin, ExternalLink, RefreshCw } from 'lucide-react';

export default function App() {
  const [currentPageId, setCurrentPageId] = React.useState<PageId>('home');

  const currentPageInfo = PAGES.find((p) => p.id === currentPageId) || PAGES[0];

  // Global Keyboard Listener for arrow switching page
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore when typing in guestbook forms
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }

      const currentIndex = PAGES.findIndex((p) => p.id === currentPageId);

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % PAGES.length;
        setCurrentPageId(PAGES[nextIndex].id);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        const prevIndex = (currentIndex - 1 + PAGES.length) % PAGES.length;
        setCurrentPageId(PAGES[prevIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPageId]);

  return (
    <div id="app-root-shell" className="min-h-screen bg-warm-bg text-warm-dark flex flex-col justify-between selection:bg-warm-dark selection:text-white antialiased">
      {/* Absolute clean layout background elements instead of flashy colored blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#F9F8F5]">
        <div className="absolute top-[30%] left-[5%] w-[40%] h-[40%] rounded-full bg-warm-panel/20 blur-[120px]" />
      </div>

      <div className="z-10 flex flex-col min-h-screen">
        {/* Navigation Bar Header */}
        <Navigation
          pages={PAGES}
          currentPageId={currentPageId}
          setCurrentPageId={setCurrentPageId}
        />

        {/* Master Content Section frame with scroll controls */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Quick chapter status header tracker */}
          <div className="flex items-center justify-between mb-5 select-none text-[10px] sm:text-xs">
            <div className="flex items-center gap-2 text-warm-accent font-sans font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-warm-dark inline-block animate-pulse" />
              <span>十面海口印记 · 第 {currentPageInfo.index} 景</span>
            </div>
            <div className="text-warm-sage font-sans font-medium tracking-wide">
              按下键盘 <span className="px-1.5 py-0.5 bg-warm-panel border border-warm-border rounded text-warm-dark font-mono font-semibold shadow-xs">←</span> 
              或 <span className="px-1.5 py-0.5 bg-warm-panel border border-warm-border rounded text-warm-dark font-mono font-semibold shadow-xs">→</span> 键便捷秒切
            </div>
          </div>

          {/* Core Interactive Card with AnimatePresence Page Transition Effects */}
          <div className="bg-white border border-warm-border rounded-xl p-6 sm:p-8 lg:p-12 shadow-xs relative overflow-hidden">
            
            {/* Elegant corner ornament */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-warm-sage/5 via-transparent to-transparent rounded-tr-xl pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPageId}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="w-full relative"
              >
                {/* Router Mapper */}
                {currentPageId === 'home' && (
                  <PageHome info={currentPageInfo} onNavigate={setCurrentPageId} />
                )}
                {currentPageId === 'history' && (
                  <PageHistory info={currentPageInfo} />
                )}
                {currentPageId === 'flora' && (
                  <PageFlora info={currentPageInfo} />
                )}
                {currentPageId === 'lakes' && (
                  <PageLakes info={currentPageInfo} />
                )}
                {currentPageId === 'avifauna' && (
                  <PageAvifauna info={currentPageInfo} />
                )}
                {currentPageId === 'museum' && (
                  <PageMuseum info={currentPageInfo} />
                )}
                {currentPageId === 'life' && (
                  <PageLife info={currentPageInfo} />
                )}
                {currentPageId === 'geography' && (
                  <PageGeography info={currentPageInfo} />
                )}
                {currentPageId === 'seasons' && (
                  <PageSeasons info={currentPageInfo} />
                )}
                {currentPageId === 'guide' && (
                  <PageGuide info={currentPageInfo} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Footer Section */}
      <footer className="z-10 py-6 border-t border-warm-border bg-warm-panel/50 backdrop-blur-md text-center text-xs text-warm-sage font-sans tracking-wide">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left leading-relaxed">
            <p className="font-bold text-warm-dark font-serif">海口人民公园沉浸式探索指南 · 十大华章</p>
            <p className="text-[10px] text-warm-sage mt-0.5 font-sans">椰岛生态微档案 / 二十三年红旗不倒历史陈列</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[10px] md:text-xs text-warm-dark">
            <span className="flex items-center gap-1 font-sans">
              <MapPin className="w-3.5 h-3.5 text-warm-sage" />
              海南省海口市龙华区大同路30号
            </span>
            <span className="text-warm-border">|</span>
            <span className="flex items-center gap-1 font-sans">
              <Compass className="w-3.5 h-3.5 text-warm-sage" />
              AAA 级国家旅游景区 (Free)
            </span>
            <span className="text-warm-border">|</span>
            <div className="flex items-center gap-1 text-warm-dark font-bold hover:underline cursor-pointer">
              <span>琼州印记簿</span>
              <Sparkles className="w-3.5 h-3.5 text-warm-sage" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
