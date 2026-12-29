import React from 'react';
import { X, CheckCircle, Sparkles, Image as ImageIcon, Zap, Layers } from 'lucide-react';

export default function ImageOptimizationModal({ isOpen, onClose, project }) {
  if (!isOpen || !project || !project.images) return null;

  const { images, brand } = project;

  const imageSlots = [
    images.hero && {
      slot: 'Hero Master Showcase',
      desc: 'Wide-angle cinematic banner matched strictly to the site topic',
      url: images.hero,
      res: '1920px wide (Optimized WebP, q=80)',
      pos: 'Above-the-fold Hero Section',
    },
    images.about && {
      slot: 'About Us Storytelling',
      desc: 'Editorial visual supporting brand origin story',
      url: images.about,
      res: '1000px wide (Lazy Loaded)',
      pos: 'About Us Section',
    },
    ...(images.showcase || []).map((it, idx) => ({
      slot: `Featured Item #0${idx + 1}: ${it.title}`,
      desc: it.desc,
      url: it.url,
      res: '800px wide (Sub-topic matched, Unique)',
      pos: `Packages / Catalog Card #${idx + 1}`,
    })),
    ...(images.services || []).map((srv, idx) => ({
      slot: `Service #0${idx + 1}: ${srv.title}`,
      desc: srv.desc,
      url: srv.url,
      res: '800px wide (Responsive)',
      pos: `Services Grid Card #${idx + 1}`,
    })),
    ...(images.gallery || []).map((url, idx) => ({
      slot: `Gallery Showcase 0${idx + 1}`,
      desc: 'Unused unique visual from domain pool (zero duplicates)',
      url: url,
      res: '800px wide (Lazy Loaded)',
      pos: 'Portfolio & Visual Gallery',
    })),
  ].filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Nexio AI — Autonomous Image Optimization Report
              </h3>
              <p className="text-xs text-slate-400">
                Sourced, compressed, and positioned autonomously for {brand?.name}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {imageSlots.map((item, index) => (
              <div
                key={index}
                className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 flex gap-4 items-start hover:border-slate-700 transition"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 border border-slate-800 bg-slate-900">
                  <img
                    src={item.url}
                    alt={item.slot}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white truncate">
                      {item.slot}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                      Auto-Optimized
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {item.desc}
                  </p>
                  <div className="pt-1 flex flex-col gap-0.5 text-[10px] text-slate-500 font-mono">
                    <span className="text-indigo-400 flex items-center gap-1">
                      <Zap className="w-3 h-3" /> {item.res}
                    </span>
                    <span>Position: {item.pos}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>All images automatically compressed via high-speed CDN and formatted as WebP</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
          >
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
}
