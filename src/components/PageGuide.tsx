/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageInfo, VisitorComment } from '../types';
import { TOUR_ROUTES, INITIAL_COMMENTS } from '../data/parkData';
import { Compass, PenTool, Star, Map, MessageSquare, AlertCircle, Trash2 } from 'lucide-react';

interface PageGuideProps {
  info: PageInfo;
}

export default function PageGuide({ info }: PageGuideProps) {
  // Route state
  const [activeRouteId, setActiveRouteId] = React.useState<string>(TOUR_ROUTES[0].id);

  // Guestbook state
  const [comments, setComments] = React.useState<VisitorComment[]>([]);
  const [authorName, setAuthorName] = React.useState('');
  const [commentContent, setCommentContent] = React.useState('');
  const [selectedRating, setSelectedRating] = React.useState(5);
  const [avatarSeed, setAvatarSeed] = React.useState('flora');
  const [selectedTag, setSelectedTag] = React.useState('游园推荐');
  const [errorMessage, setErrorMessage] = React.useState('');

  const activeRoute = TOUR_ROUTES.find((r) => r.id === activeRouteId) || TOUR_ROUTES[0];

  // Load comments on mount
  React.useEffect(() => {
    const cached = localStorage.getItem('haikou_park_comments_v2');
    if (cached) {
      try {
        setComments(JSON.parse(cached));
      } catch (err) {
        setComments(INITIAL_COMMENTS);
      }
    } else {
      setComments(INITIAL_COMMENTS);
      localStorage.setItem('haikou_park_comments_v2', JSON.stringify(INITIAL_COMMENTS));
    }
  }, []);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentContent.trim()) {
      setErrorMessage('请完整填写昵称与留言感悟！');
      return;
    }
    setErrorMessage('');

    const newComment: VisitorComment = {
      id: String(Date.now()),
      author: authorName,
      avatarSeed,
      rating: selectedRating,
      content: commentContent,
      timestamp: new Date().toISOString().substring(0, 16).replace('T', ' '),
      tag: selectedTag
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    localStorage.setItem('haikou_park_comments_v2', JSON.stringify(updated));

    // Reset fields
    setAuthorName('');
    setCommentContent('');
    setSelectedRating(5);
  };

  const handleDeleteComment = (id: string) => {
    const updated = comments.filter((c) => c.id !== id);
    setComments(updated);
    localStorage.setItem('haikou_park_comments_v2', JSON.stringify(updated));
  };

  return (
    <div id="page-guide-container" className="flex flex-col lg:flex-row gap-12 items-stretch text-warm-dark">
      {/* Left Column: Route Planner */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
            <Compass className="w-3.5 h-3.5 text-warm-sage" />
            <span>智能路径向导 · 定制您的微旅游线路</span>
          </span>

          <h3 className="text-base font-serif font-bold text-warm-dark">自助探访路线定制</h3>
          <p className="text-xs text-warm-sage mt-1">根据您的出游诉求与年龄喜好选择契合的步行路径。</p>

          {/* Route selector buttons */}
          <div className="mt-5 space-y-2">
            {TOUR_ROUTES.map((rt) => {
              const isSelected = rt.id === activeRouteId;
              return (
                <button
                  key={rt.id}
                  id={`route-btn-${rt.id}`}
                  onClick={() => setActiveRouteId(rt.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-sm border text-left cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-warm-dark text-white border-warm-dark shadow-xs'
                      : 'bg-white hover:bg-warm-badge text-warm-dark border-warm-border'
                  }`}
                >
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold font-serif">{rt.name}</h4>
                    <p className={`text-[9px] mt-0.5 font-mono uppercase tracking-wider ${isSelected ? 'text-warm-badge' : 'text-warm-sage'}`}>
                      耗时：{rt.duration} · 适宜：{rt.suitability}
                    </p>
                  </div>
                  <Map className={`w-3.5 h-3.5 shrink-0 ml-3 ${isSelected ? 'text-white' : 'text-warm-sage'}`} />
                </button>
              );
            })}
          </div>

          {/* Path step line drawer diagram */}
          <div className="mt-8 p-4 bg-white rounded border border-warm-border shadow-xs">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-warm-dark mb-4 flex items-center gap-1.5">
              <span className="w-1 h-3 bg-warm-dark rounded-sm inline-block" />
              线路途经关卡节点
            </h4>

            {/* Stepper with connecting line */}
            <div className="relative pl-6 border-l border-warm-border space-y-5 py-1">
              <AnimatePresence mode="popLayout">
                {activeRoute.steps.map((step, idx) => {
                  const isFirst = idx === 0;
                  const isLast = idx === activeRoute.steps.length - 1;
                  return (
                    <motion.div
                      key={step}
                      initial={{ scale: 0.95, opacity: 0, x: -10 }}
                      animate={{ scale: 1, opacity: 1, x: 0 }}
                      transition={{ duration: 0.15, delay: idx * 0.05 }}
                      className="relative"
                    >
                      {/* Floating marker circle node */}
                      <span className={`absolute -left-[30px] top-1 w-4 h-4 rounded-full border flex items-center justify-center font-mono text-[9px] font-bold ${
                        isFirst 
                          ? 'bg-warm-dark border-white text-white' 
                          : isLast 
                            ? 'bg-warm-accent border-white text-white' 
                            : 'bg-white border-warm-border text-warm-sage'
                      }`}>
                        {idx + 1}
                      </span>
                      <div>
                        <h5 className="text-xs font-semibold text-warm-dark leading-tight flex items-baseline gap-1.5">
                          {step}
                          {isFirst && <span className="text-[8px] uppercase font-mono tracking-wider font-bold bg-warm-badge text-warm-accent px-1.5 py-0.2 rounded-sm border border-warm-border">起点</span>}
                          {isLast && <span className="text-[8px] uppercase font-mono tracking-wider font-bold bg-warm-badge text-warm-accent px-1.5 py-0.2 rounded-sm border border-warm-border">落幕</span>}
                        </h5>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Informational advice */}
        <div className="mt-6 text-xs text-warm-sage bg-white p-3.5 rounded border border-warm-border leading-relaxed font-sans shadow-xs">
          <strong>💡 游玩贴士：</strong>
          公园为免门票开放，最佳抵达公交：海口公交 4路、19路、25路 至人民公园站直达。建议搭配周边骑楼老街的老字号清补凉，体验更地道的椰岛风味。
        </div>
      </div>

      {/* Right Column: Guestbook Interactive Board */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 bg-warm-panel rounded border border-warm-border shadow-xs justify-between">
        <div className="flex flex-col h-full justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warm-badge text-warm-accent text-[10px] uppercase font-bold tracking-widest mb-6 rounded-sm border border-warm-border">
              <MessageSquare className="w-3.5 h-3.5 text-warm-sage" />
              <span>西湖小榭留言簿 · 留下一抹椰风回忆</span>
            </span>

            {/* Comment Form Submit */}
            <form id="comment-form" onSubmit={handlePostComment} className="bg-white p-4 rounded border border-warm-border mb-6 shadow-xs">
              <h4 className="text-xs font-bold text-warm-dark font-serif mb-3">记录留言印记 (Share Your Thoughts)</h4>

              <div className="grid grid-cols-2 gap-2 mb-3">
                {/* Name */}
                <input
                  type="text"
                  placeholder="入园客官尊姓大名..."
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  maxLength={15}
                  className="px-3 py-2 text-xs bg-white border border-warm-border rounded-sm outline-none focus:border-warm-dark font-sans"
                />

                {/* Rating selection */}
                <div className="flex items-center justify-between border border-warm-border bg-white rounded-sm px-2 text-xs text-warm-dark">
                  <span className="text-[10px] text-warm-sage font-mono uppercase tracking-wider">喜爱度:</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((st) => (
                      <button
                        type="button"
                        key={st}
                        onClick={() => setSelectedRating(st)}
                        className="text-warm-accent focus:outline-none cursor-pointer"
                      >
                        <Star className={`w-3.5 h-3.5 ${st <= selectedRating ? 'fill-warm-accent text-warm-accent' : 'text-warm-border'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tag and Avatar fields */}
              <div className="grid grid-cols-2 gap-2 mb-3 text-xs text-warm-dark">
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="px-2 py-1.5 bg-white border border-warm-border rounded-sm outline-none focus:border-warm-dark cursor-pointer font-sans"
                >
                  <option value="游园推荐">🌟 游园推荐</option>
                  <option value="历史古迹">🏰 历史古迹</option>
                  <option value="植物科普">🌳 植物科普</option>
                  <option value="市井曲艺">🎨 市井曲艺</option>
                  <option value="风景如画">📸 风景如画</option>
                </select>

                <select
                  value={avatarSeed}
                  onChange={(e) => setAvatarSeed(e.target.value)}
                  className="px-2 py-1.5 bg-white border border-warm-border rounded-sm outline-none focus:border-warm-dark cursor-pointer font-sans"
                >
                  <option value="flora">🌸 绿叶仙子</option>
                  <option value="amber">🍂 椰风老饕</option>
                  <option value="leo">😎 阳光行客</option>
                  <option value="jade">🎋 翠竹雅士</option>
                </select>
              </div>

              {/* Text comment */}
              <textarea
                placeholder="在这青草百榕树阴下，写下你和这个公园的难忘印记吧..."
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                maxLength={200}
                rows={2}
                className="w-full px-3 py-2 text-xs bg-white border border-warm-border rounded-sm outline-none focus:border-warm-dark resize-none font-sans"
              />

              {errorMessage && (
                <div className="mt-2 text-[10px] text-warm-accent flex items-center gap-1 font-mono uppercase tracking-wider">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-warm-dark hover:bg-warm-dark/95 text-white font-bold font-sans text-[10px] uppercase tracking-widest border border-warm-dark rounded-sm cursor-pointer shadow-xs transition-colors"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>敲盖印记</span>
                </button>
              </div>
            </form>
          </div>

          {/* List of custom posts with local scroll */}
          <div>
            <h5 className="text-[9px] uppercase tracking-widest font-mono text-warm-sage px-2.5 py-1.5 bg-warm-badge border border-warm-border rounded-sm mb-3 font-bold">
              长廊留言纪录簿 (Local Visitor Stories)
            </h5>

            <div className="max-h-[165px] overflow-y-auto space-y-3 pr-1">
              <AnimatePresence>
                {comments.length === 0 ? (
                  <p className="text-xs text-warm-sage text-center py-4 italic font-serif">暂无流连印记，期待您的书写！</p>
                ) : (
                  comments.map((comm) => (
                    <motion.div
                      key={comm.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-3 bg-white rounded border border-warm-border relative group shadow-2xs"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-sm bg-warm-panel border border-warm-border flex items-center justify-center text-xs font-sans">
                            {comm.avatarSeed === 'flora' && '🌸'}
                            {comm.avatarSeed === 'amber' && '🍂'}
                            {comm.avatarSeed === 'leo' && '😎'}
                            {comm.avatarSeed === 'jade' && '🎋'}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-warm-dark font-serif">{comm.author}</span>
                            <span className="text-[8px] uppercase tracking-wider text-warm-accent bg-warm-badge border border-warm-border px-1.5 py-0.2 rounded-sm ml-2 font-bold font-mono">
                              {comm.tag}
                            </span>
                          </div>
                        </div>

                        {/* Stars and delete */}
                        <div className="flex items-center gap-2">
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className={`w-2.5 h-2.5 ${starIdx < comm.rating ? 'text-warm-accent fill-warm-accent' : 'text-warm-panel'}`}
                              />
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteComment(comm.id)}
                            className="text-warm-sage hover:text-warm-accent transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 p-0.5 cursor-pointer"
                            title="删除留言"
                          >
                            <Trash2 className="w-3.5 h-3.5 font-bold" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-warm-dark/80 mt-2 leading-relaxed font-sans">
                        {comm.content}
                      </p>

                      <div className="text-[9px] text-warm-sage font-mono mt-2 text-right">
                        {comm.timestamp}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
