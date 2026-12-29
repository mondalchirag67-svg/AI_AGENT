import React, { useState } from 'react';
import { 
  X, History, Trash2, ArrowRight, Download, Search, 
  Sparkles, CheckCircle2, Clock, Layers, ExternalLink 
} from 'lucide-react';
import JSZip from 'jszip';
import confetti from 'canvas-confetti';

export default function HistoryDrawer({
  isOpen,
  onClose,
  history,
  onRestoreProject,
  onDeleteProject,
  onClearAllHistory,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredHistory = history.filter((item) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      item.brand?.name?.toLowerCase().includes(q) ||
      item.prompt?.toLowerCase().includes(q) ||
      item.mode?.toLowerCase().includes(q) ||
      item.images?.category?.toLowerCase().includes(q)
    );
  });

  const handleDownloadZip = async (item, e) => {
    e.stopPropagation();
    try {
      const zip = new JSZip();
      Object.entries(item.files || {}).forEach(([filename, content]) => {
        zip.file(filename, content);
      });

      const readme = `# ${item.brand?.name || 'Website'}
Restored from Nexio AI Memory.
Mode: ${item.mode === 'multi_page' ? 'Multi-Page Website' : 'Single-Page Landing Page'}
Timestamp: ${item.dateFormatted}
`;
      zip.file('README.md', readme);

      const blob = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${(item.brand?.name || 'website').toLowerCase().replace(/[^a-z0-9]/g, '-')}-archive.zip`;
      link.click();

      try {
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
      } catch (err) {}
    } catch (err) {
      console.error('Download error:', err);
      alert('Could not export ZIP archive.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md sm:max-w-lg bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Project Memory</h3>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                  {history.length} Saved
                </span>
              </div>
              <p className="text-xs text-slate-400">Nexio AI remembers all your creations</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search bar */}
        <div className="p-3 border-b border-slate-800 bg-slate-900">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saved websites by name or industry..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredHistory.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-slate-500 text-xs">
              <History className="w-8 h-8 text-slate-600 mb-2" />
              <p className="font-semibold text-slate-400">No websites found in memory</p>
              <p className="text-slate-500 mt-1">
                {searchQuery ? 'Try a different search query' : 'Any website you generate will be automatically remembered here.'}
              </p>
            </div>
          ) : (
            filteredHistory.map((item) => (
              <div
                key={item.id}
                className="bg-slate-950 border border-slate-800 hover:border-indigo-500/40 rounded-xl p-3.5 flex flex-col gap-3 transition group"
              >
                <div className="flex gap-3 items-start">
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-slate-800 bg-slate-900">
                    <img
                      src={item.images?.hero}
                      alt={item.brand?.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <h4 className="text-sm font-bold text-white truncate">
                        {item.brand?.name}
                      </h4>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 shrink-0">
                        {item.mode === 'multi_page' ? 'Multi-Page' : 'Single Landing'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-1">
                      {item.brand?.tag || item.prompt}
                    </p>

                    <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {item.dateFormatted}
                      </span>
                      <span>•</span>
                      <span>{item.pageCount || 1} file(s)</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => {
                      onRestoreProject(item);
                      onClose();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-sm"
                  >
                    <span>Restore & View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => handleDownloadZip(item, e)}
                      title="Download ZIP archive"
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onDeleteProject(item.id)}
                      title="Remove from memory"
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-950/50 hover:text-red-400 text-slate-500 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {history.length > 0 && (
          <div className="p-3 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between">
            <span className="text-[11px] text-slate-500">
              Preserved across browser sessions
            </span>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear all website history from memory?')) {
                  onClearAllHistory();
                }
              }}
              className="text-xs text-red-400 hover:text-red-300 font-semibold transition"
            >
              Clear All Memory
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
