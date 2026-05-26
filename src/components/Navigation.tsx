/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId, PageInfo } from '../types';
import { Menu, X, ArrowLeft, ArrowRight, MapPin, Sparkles } from 'lucide-react';

interface NavigationProps {
  pages: PageInfo[];
  currentPageId: PageId;
  setCurrentPageId: (id: PageId) => void;
}

export default function Navigation({ pages, currentPageId, setCurrentPageId }: NavigationProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const currentIndex = pages.findIndex((p) => p.id === currentPageId);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % pages.length;
    setCurrentPageId(pages[nextIndex].id);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + pages.length) % pages.length;
    setCurrentPageId(pages[prevIndex].id);
  };

  return (
    <>
      {/* Top Banner Navigation */}
      <header id="app-header" className="sticky top-0 z-40 bg-warm-bg/95 backdrop-blur-md border-b border-warm-border px-4 py-3 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            onClick={() => setCurrentPageId('home')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-warm-dark flex items-center justify-center text-white font-serif text-base font-bold transition-colors">
              海
            </div>
            <div>
              <h1 className="font-serif font-bold text-base text-warm-dark tracking-wide flex items-center gap-1.5">
                海口人民公园
                <span className="text-[10px] bg-warm-badge text-warm-accent font-sans px-2 py-0.5 rounded font-bold hidden sm:inline">
                  国家AAA级景区
                </span>
              </h1>
              <p className="text-[9px] text-warm-sage font-mono tracking-widest uppercase">Haikou People's Park</p>
            </div>
          </div>

          {/* Desktop Pagination List */}
          <nav className="hidden xl:flex items-center gap-1">
            {pages.map((p) => {
              const isActive = p.id === currentPageId;
              return (
                <button
                  key={p.id}
                  id={`nav-btn-${p.id}`}
                  onClick={() => setCurrentPageId(p.id)}
                  className={`relative px-3 py-1.5 rounded text-xs font-semibold cursor-pointer transition-colors duration-300 ${
                    isActive ? 'text-warm-dark font-bold' : 'text-warm-sage opacity-60 hover:opacity-100'
                  }`}
                >
                  <span className="font-mono text-[9px] block opacity-70 text-center">{String(p.index).padStart(2, '0')}</span>
                  <span>{p.title}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navTabIndicator"
                      className="absolute bottom-0 left-1 right-1 h-0.5 bg-warm-dark"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Menu */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1.5 font-sans text-[10px] text-warm-accent bg-warm-panel py-1 px-3 rounded border border-warm-border uppercase font-semibold tracking-wider">
              <MapPin className="w-3 h-3 text-warm-sage" />
              <span>海口大同路30号</span>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center bg-warm-panel/80 p-0.5 rounded border border-warm-border">
              <button
                id="nav-prev-arrow"
                onClick={handlePrev}
                className="p-1 px-2 text-warm-dark hover:text-warm-sage hover:bg-white rounded cursor-pointer transition-colors"
                title="上一页"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="px-2 font-mono text-xs font-semibold text-warm-dark">
                {currentIndex + 1} <span className="opacity-40">/</span> {pages.length}
              </div>
              <button
                id="nav-next-arrow"
                onClick={handleNext}
                className="p-1 px-2 text-warm-dark hover:text-warm-sage hover:bg-white rounded cursor-pointer transition-colors"
                title="下一页"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Menu trigger */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 text-warm-dark focus:outline-none hover:bg-warm-panel rounded cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Floating progress marker for screens */}
      <div className="fixed bottom-6 right-6 z-30 hidden lg:flex flex-col gap-1.5 items-end">
        {pages.map((p, idx) => {
          const isActive = p.id === currentPageId;
          return (
            <div key={p.id} className="flex items-center gap-3 group">
              <span className={`text-[10px] font-mono select-none px-2 py-0.5 rounded bg-warm-dark text-warm-bg border border-warm-border shadow-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 ${isActive ? '!opacity-100 font-bold' : ''}`}>
                {p.title}
              </span>
              <button
                id={`floating-dot-${p.id}`}
                onClick={() => setCurrentPageId(p.id)}
                className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? 'bg-warm-dark border-white scale-125 ring-2 ring-warm-sage/50' 
                    : 'bg-white border-warm-border group-hover:bg-warm-panel'
                }`}
                aria-label={`Go to section ${p.title}`}
              />
            </div>
          );
        })}
      </div>

      {/* Mobile Drawer Slide Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[57px] max-h-[85vh] overflow-y-auto bg-warm-panel/95 backdrop-blur-lg border-b border-warm-border shadow-md z-35 p-6 xl:hidden"
          >
            <h3 className="text-xs font-bold text-warm-dark uppercase tracking-widest border-b border-warm-border pb-2 mb-4 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-warm-sage" />
              十景精美导览目录
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {pages.map((p) => {
                const isActive = p.id === currentPageId;
                return (
                  <button
                    key={p.id}
                    id={`drawer-btn-${p.id}`}
                    onClick={() => {
                      setCurrentPageId(p.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-start gap-2.5 p-3 rounded border text-left cursor-pointer transition-all duration-200 ${
                      isActive
                        ? 'bg-warm-dark text-white border-warm-dark shadow-sm'
                        : 'bg-white hover:bg-warm-badge/45 text-warm-dark border-warm-border'
                    }`}
                  >
                    <span className={`font-mono text-xs font-bold ${isActive ? 'text-warm-badge' : 'text-warm-accent'}`}>
                      {String(p.index).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold leading-tight">{p.title}</h4>
                      <p className={`text-[10px] mt-0.5 line-clamp-1 ${isActive ? 'text-warm-badge/85' : 'text-warm-sage'}`}>
                        {p.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
