import React, { useState } from 'react';
import {
  Sparkles, Volume2, VolumeX, RefreshCw, Layers, History,
  Cpu, Settings2, CheckCircle2, AlertCircle, RotateCcw, X
} from 'lucide-react';
import { saveOllamaSettings, getOllamaSettings } from '../services/ollamaAgent';
import { clearImageAntiRepeatLedger } from '../services/imageRegistry';
import { clearBrandAntiRepeatLedger } from '../services/siteBlueprints';

export default function Navbar({
  onReset,
  isSoundOn,
  onToggleSound,
  currentProject,
  onOpenHistory,
  historyCount = 0,
  ollamaStatus,
  onRefreshOllama,
}) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [customUrl, setCustomUrl] = useState(() => getOllamaSettings().customUrl || '');
  const [enabled, setEnabled] = useState(() => getOllamaSettings().enabled !== false);
  const [memoryResetMsg, setMemoryResetMsg] = useState('');

  const isOllamaActive = ollamaStatus?.connected && enabled && ollamaStatus?.selectedModel;

  const handleToggleOllama = () => {
    const next = !enabled;
    setEnabled(next);
    saveOllamaSettings({ enabled: next });
    onRefreshOllama?.();
  };

  const handleModelChange = (model) => {
    saveOllamaSettings({ model });
    onRefreshOllama?.();
  };

  const handleSaveUrl = () => {
    saveOllamaSettings({ customUrl: customUrl.trim() });
    onRefreshOllama?.(customUrl.trim());
  };

  const handleClearAntiRepeat = () => {
    clearImageAntiRepeatLedger();
    clearBrandAntiRepeatLedger();
    setMemoryResetMsg('Fresh rotation reset!');
    setTimeout(() => setMemoryResetMsg(''), 2200);
  };

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Brand & Status */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-base tracking-tight text-white">Nexio AI</span>
            <span className="hidden sm:inline text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Autonomous Agent
            </span>
          </div>
          <button
            onClick={() => setIsSettingsOpen((v) => !v)}
            className="flex items-center gap-1.5 text-[11px] font-medium hover:opacity-90 transition"
            title="Click to configure local Ollama AI engine"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isOllamaActive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <span className={isOllamaActive ? 'text-emerald-400' : 'text-amber-300'}>
              {isOllamaActive
                ? `Ollama: ${ollamaStatus.selectedModel}`
                : enabled
                ? 'Smart Engine (Ollama offline)'
                : 'Smart Engine (AI paused)'}
            </span>
          </button>
        </div>
      </div>

      {/* Center project info if active */}
      {currentProject && (
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs text-slate-300 max-w-sm truncate">
          <Layers className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="font-semibold text-white truncate">{currentProject.brand?.name}</span>
          <span className="text-slate-500">•</span>
          <span className="capitalize text-slate-400 shrink-0">
            {currentProject.mode === 'single_page' ? 'Single Page' : 'Multi-Page'}
          </span>
        </div>
      )}

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        {/* Ollama Settings Button */}
        <div className="relative">
          <button
            onClick={() => setIsSettingsOpen((v) => !v)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition ${
              isSettingsOpen
                ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
            }`}
            title="Ollama Local LLM & Agent Settings"
          >
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden md:inline">AI Engine</span>
            <Settings2 className="w-3 h-3 text-slate-400" />
          </button>

          {isSettingsOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-4 z-50 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-400" />
                  <h4 className="text-sm font-bold text-white">Local Ollama AI Agent</h4>
                </div>
                <button
                  onClick={() => setIsSettingsOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Status badge */}
              <div
                className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
                  ollamaStatus?.connected
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                }`}
              >
                {ollamaStatus?.connected ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                )}
                <div className="space-y-1">
                  <div className="font-bold">
                    {ollamaStatus?.connected ? 'Connected to Ollama' : 'Ollama Server Not Running'}
                  </div>
                  <div className="opacity-85 leading-relaxed">
                    {ollamaStatus?.connected
                      ? `${ollamaStatus.models.length} model(s) ready via ${ollamaStatus.baseUrl}`
                      : 'Run "ollama serve" (or start-nexio.bat). Smart Multi-Variant Engine is active meanwhile.'}
                  </div>
                </div>
              </div>

              {/* Toggle AI */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Use Ollama LLM</span>
                <button
                  onClick={handleToggleOllama}
                  className={`px-3 py-1 rounded-full font-bold transition ${
                    enabled ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {enabled ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Model selector */}
              {ollamaStatus?.models?.length > 0 && (
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-semibold text-slate-400">Active Model</label>
                  <select
                    value={ollamaStatus.selectedModel}
                    onChange={(e) => handleModelChange(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    {ollamaStatus.models.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Custom URL */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-slate-400">Custom Ollama URL (optional)</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="http://localhost:11434"
                    className="flex-1 min-w-0 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={handleSaveUrl}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700"
                  >
                    Retry
                  </button>
                </div>
              </div>

              {/* Reset anti-repeat ledger */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={handleClearAntiRepeat}
                  className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 hover:text-white transition"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Anti-Repeat Rotation</span>
                </button>
                {memoryResetMsg && (
                  <span className="text-[11px] text-emerald-400 font-semibold">{memoryResetMsg}</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Memory & History Button */}
        <button
          onClick={onOpenHistory}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
          title="Open Website Memory & Past History"
        >
          <History className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">History</span>
          <span className="px-1.5 py-0.2 rounded-full bg-indigo-600/30 text-indigo-300 text-[10px] font-bold">
            {historyCount}
          </span>
        </button>

        {/* Voice Audio Feedback Toggle */}
        <button
          onClick={onToggleSound}
          title={isSoundOn ? 'Voice Feedback Enabled (Click to Mute)' : 'Voice Feedback Muted (Click to Unmute)'}
          className={`p-2 rounded-lg border transition ${
            isSoundOn
              ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
          }`}
        >
          {isSoundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Reset / New Project */}
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden sm:inline">New</span>
        </button>
      </div>
    </header>
  );
}
