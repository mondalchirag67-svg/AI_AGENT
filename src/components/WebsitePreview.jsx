import React, { useState, useEffect, useRef } from 'react';
import { 
  Monitor, Tablet, Smartphone, Maximize2, ExternalLink, 
  RotateCw, Check, Sparkles, Layers, Image as ImageIcon
} from 'lucide-react';

export default function WebsitePreview({
  project,
  onOpenImageInspector,
}) {
  const [viewport, setViewport] = useState('desktop'); // desktop | tablet | mobile
  const [activePageKey, setActivePageKey] = useState('index.html');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const iframeRef = useRef(null);

  // When project changes, reset active page to index.html
  useEffect(() => {
    setActivePageKey('index.html');
  }, [project]);

  // Update iframe content when project or active page changes
  useEffect(() => {
    if (!project || !project.files) return;
    const currentHtml = project.files[activePageKey] || project.files['index.html'];
    if (iframeRef.current) {
      iframeRef.current.srcdoc = currentHtml;
    }
  }, [project, activePageKey]);

  if (!project) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-950">
        <div className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 animate-float">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Nexio AI Preview Studio</h2>
        <p className="text-sm text-slate-400 max-w-md mb-6 leading-relaxed">
          Speak your voice command or type a prompt on the left. Nexio AI will autonomously source optimized images, assemble the responsive layout, and render your website live here.
        </p>
        <div className="flex flex-wrap gap-2 justify-center max-w-lg">
          <span className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
            🎯 Zero Image Upload Needed
          </span>
          <span className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
            📱 Fully Responsive Viewports
          </span>
          <span className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
            📑 Single & Multi-Page Support
          </span>
        </div>
      </div>
    );
  }

  const pages = Object.keys(project.files || {});
  const isMultiPage = project.mode === 'multi_page' && pages.length > 1;

  // Open in new tab using a Blob URL
  const handleOpenInNewTab = () => {
    const currentHtml = project.files[activePageKey] || project.files['index.html'];
    const blob = new Blob([currentHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  const getViewportContainerStyle = () => {
    switch (viewport) {
      case 'mobile':
        return 'w-[375px] h-[720px] rounded-[36px] border-[10px] border-slate-800 shadow-2xl overflow-hidden';
      case 'tablet':
        return 'w-[768px] h-[850px] rounded-[24px] border-[8px] border-slate-800 shadow-2xl overflow-hidden';
      case 'desktop':
      default:
        return 'w-full h-full border border-slate-800 rounded-xl overflow-hidden';
    }
  };

  return (
    <div className={`flex-1 flex flex-col bg-slate-950 overflow-hidden ${isFullscreen ? 'fixed inset-0 z-50' : 'relative'}`}>
      
      {/* Top Studio Control Bar */}
      <div className="h-14 border-b border-slate-800 bg-slate-900/90 px-4 flex items-center justify-between gap-4 shrink-0">
        
        {/* Left: Responsive Viewport Selectors */}
        <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setViewport('desktop')}
            title="Desktop View"
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
              viewport === 'desktop'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Desktop</span>
          </button>

          <button
            onClick={() => setViewport('tablet')}
            title="Tablet View (768px)"
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
              viewport === 'tablet'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tablet</span>
          </button>

          <button
            onClick={() => setViewport('mobile')}
            title="Mobile View (375px)"
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
              viewport === 'mobile'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>

        {/* Center: Multi-Page Route Switcher Tabs */}
        {isMultiPage && (
          <div className="flex items-center gap-1 overflow-x-auto max-w-md py-1">
            {pages.map((pageName) => {
              const label =
                pageName === 'index.html'
                  ? 'Home'
                  : pageName.replace('.html', '').replace('-', ' ');
              const isActive = activePageKey === pageName;
              return (
                <button
                  key={pageName}
                  onClick={() => setActivePageKey(pageName)}
                  className={`capitalize px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-slate-800 text-white border border-slate-700 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Right Tools */}
        <div className="flex items-center gap-2">
          {/* Images Inspector button */}
          <button
            onClick={onOpenImageInspector}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-300 transition"
          >
            <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span>Curated Images</span>
          </button>

          {/* Open in new tab */}
          <button
            onClick={handleOpenInNewTab}
            title="Open website in new browser tab"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition"
          >
            <ExternalLink className="w-4 h-4" />
          </button>

          {/* Fullscreen toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div className="flex-1 bg-slate-950 p-4 sm:p-6 flex items-center justify-center overflow-auto">
        <div className={`${getViewportContainerStyle()} transition-all duration-300 bg-slate-900 relative`}>
          <iframe
            ref={iframeRef}
            title="Nexio AI Generated Website Preview"
            className="w-full h-full bg-slate-950 border-0"
            sandbox="allow-scripts allow-forms allow-same-origin allow-modals"
          />
        </div>
      </div>

    </div>
  );
}
