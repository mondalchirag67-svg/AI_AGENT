import React, { useState, useEffect, useRef } from 'react';
import {
  Mic, MicOff, Send, Sparkles, CheckCircle2, ArrowRight,
  HelpCircle, Volume2, Wand2, Radio, Cpu
} from 'lucide-react';
import { voiceAgent } from '../services/voiceAgent';
import { processUserInput } from '../services/conversationBrain';
import { analyzeIntentWithOllama, chatWithOllama, getOllamaSettings } from '../services/ollamaAgent';

export default function NexioChat({
  onGenerate,
  onEdit,
  onSwitchMode,
  isGenerating,
  generationStep,
  generationLabel,
  currentMode,
  setRequestedMode,
  currentProject,
  isSoundOn,
  onRestoreProject,
  ollamaStatus,
}) {
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [handsFreeMode, setHandsFreeMode] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'nexio',
      text: "Hello! I am **Nexio AI**, your autonomous website builder agent powered by **local Ollama AI** + a curated sub-topic image engine.\n\nI can **create any type of website** (with rich tour packages, interactive menus/carts, car inventories, rooms & pricing), **never repeat** the same design or photos, and **edit the entire live site** whenever you ask!",
      options: [
        { label: '✈️ Travel Website (Tour Packages)', mode: 'single_page', prompt: 'Make a complete travel website with many tour packages, travel services, pricing, and contact section' },
        { label: '🍔 Food Order Website (Live Cart)', mode: 'single_page', prompt: 'Make a food order website with interactive menu and add-to-cart' },
        { label: '🏎️ Luxury Car Showroom (Multi-Page)', mode: 'multi_page', prompt: 'Make a luxury car showroom multi-page website with vehicle inventory and test drive booking' },
      ],
      question: 'What would you like to build or customize today?',
    },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating, generationStep, isThinking]);

  useEffect(() => {
    voiceAgent.onSpeakingChangeCallback = (speaking) => {
      setIsAgentSpeaking(speaking);
    };
  }, []);

  const addNexioMessage = (payload) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + Math.floor(Math.random() * 1000), sender: 'nexio', ...payload },
    ]);
    if (isSoundOn && payload.voiceText) {
      voiceAgent.speak(payload.voiceText);
    }
  };

  const handleToggleVoice = () => {
    voiceAgent.toggleListening(
      (transcript, isFinal) => {
        setInputText(transcript);
        if (isFinal) {
          setIsListening(false);
          handleProcessMessage(transcript);
        }
      },
      (status) => {
        setIsListening(status === 'listening');
      }
    );
  };

  const handleToggleHandsFree = () => {
    const next = voiceAgent.toggleConversationalLoop();
    setHandsFreeMode(next);
  };

  /**
   * Smart two-way handler: uses fast local rules first + Ollama LLM intent/chat
   * fallback when Ollama is connected and enabled!
   */
  const handleProcessMessage = async (rawText = inputText, explicitMode = null) => {
    const text = (rawText || '').trim();
    if (!text || isGenerating) return;

    setMessages((prev) => [...prev, { id: Date.now(), sender: 'user', text }]);
    setInputText('');

    const ollamaEnabled = ollamaStatus?.connected && getOllamaSettings().enabled !== false && ollamaStatus?.selectedModel;
    const analysis = processUserInput(text, explicitMode || currentMode, currentProject);

    // 1. Direct restore
    if (analysis.type === 'restore') {
      addNexioMessage({ text: analysis.text, voiceText: analysis.voiceText });
      onRestoreProject?.(analysis.project);
      return;
    }

    // 2. Direct single/multi mode switch keeping existing blueprint!
    if (analysis.type === 'switch_mode') {
      setRequestedMode(analysis.mode);
      addNexioMessage({ text: analysis.text, voiceText: analysis.voiceText });
      onSwitchMode?.(analysis.mode);
      return;
    }

    // 3. Direct live edit of current website
    if (analysis.type === 'edit') {
      const result = await onEdit?.(analysis.command);
      if (result?.note) {
        addNexioMessage({
          text: `${result.engineLabel ? `**[${result.engineLabel}]** ` : ''}${result.note}`,
          voiceText: result.note,
        });
      }
      return;
    }

    // 4. Direct clarification
    if (analysis.type === 'clarification') {
      addNexioMessage({
        text: analysis.text,
        question: analysis.question,
        options: analysis.options,
        isClarification: true,
        voiceText: analysis.voiceText,
      });
      return;
    }

    // 5. Chat / Q&A (upgrade reply with Ollama if connected and it's an open question!)
    if (analysis.type === 'chat') {
      const isMemoryOrHelp =
        text.toLowerCase().includes('history') ||
        text.toLowerCase().includes('memory') ||
        text.toLowerCase().includes('difference') ||
        text.toLowerCase().includes('image');

      if (ollamaEnabled && !isMemoryOrHelp && text.length > 8) {
        setIsThinking(true);
        try {
          const llmReply = await chatWithOllama({
            userText: text,
            currentBlueprint: currentProject?.blueprint || null,
            status: ollamaStatus,
          });
          setIsThinking(false);
          if (llmReply) {
            addNexioMessage({
              text: llmReply,
              question: analysis.question,
              options: analysis.options,
              voiceText: llmReply.replace(/[*_#]/g, ''),
            });
            return;
          }
        } catch {
          setIsThinking(false);
        }
      }

      addNexioMessage({
        text: analysis.text,
        question: analysis.question,
        options: analysis.options,
        voiceText: analysis.voiceText,
      });
      return;
    }

    // 6. Generate / Regenerate — check Ollama intent router only if message might be conversational or an edit
    let finalIntent = 'generate';
    let finalMode = analysis.mode;
    let finalCategoryHint = analysis.categoryHint || null;

    if (ollamaEnabled && currentProject?.blueprint && !analysis.isRegenerate && !explicitMode) {
      const lower = text.toLowerCase();
      const obviouslyNewSite =
        (lower.startsWith('make a ') || lower.startsWith('create a ') || lower.startsWith('build a ')) &&
        !lower.includes('change') &&
        !lower.includes('instead');

      if (!obviouslyNewSite) {
        setIsThinking(true);
        try {
          const routed = await analyzeIntentWithOllama(text, currentProject.blueprint, ollamaStatus);
          setIsThinking(false);
          if (routed?.intent === 'edit') {
            const result = await onEdit?.(text);
            if (result?.note) {
              addNexioMessage({
                text: `${result.engineLabel ? `**[${result.engineLabel}]** ` : ''}${result.note}`,
                voiceText: result.note,
              });
            }
            return;
          }
          if (routed?.intent === 'chat' && routed?.reply) {
            addNexioMessage({ text: routed.reply, voiceText: routed.reply });
            return;
          }
          if (routed?.intent === 'create' || routed?.intent === 'regenerate') {
            finalIntent = 'generate';
            if (routed.mode === 'single_page' || routed.mode === 'multi_page') {
              finalMode = routed.mode;
            }
            if (routed.category && routed.category !== 'custom') {
              finalCategoryHint = routed.category;
            }
          }
        } catch {
          setIsThinking(false);
        }
      }
    }

    if (finalIntent === 'generate') {
      setRequestedMode(finalMode);
      addNexioMessage({ text: analysis.text, voiceText: analysis.voiceText });
      const genResult = await onGenerate(analysis.prompt, finalMode, false, {
        categoryHint: finalCategoryHint,
        forceFresh: Boolean(analysis.isRegenerate),
      });
      if (genResult?.summary) {
        addNexioMessage({
          text: genResult.summary,
          voiceText: genResult.brandName
            ? `Your new website for ${genResult.brandName} is ready.`
            : undefined,
        });
      }
    }
  };

  const handleSelectOption = (opt) => {
    if (opt.isRestore && opt.projectToRestore && onRestoreProject) {
      onRestoreProject(opt.projectToRestore);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: 'user', text: `Restore ${opt.projectToRestore.brand?.name}` },
        { id: Date.now() + 1, sender: 'nexio', text: `Restored **${opt.projectToRestore.brand?.name}** from memory!` },
      ]);
      return;
    }
    if (opt.mode) setRequestedMode(opt.mode);
    handleProcessMessage(opt.prompt, opt.mode);
  };

  const handleReplayVoice = (text) => {
    voiceAgent.speak((text || '').replace(/[*_#`]/g, ''));
  };

  // Contextual quick-action chips based on the currently loaded website!
  const category = currentProject?.blueprint?.category;
  const quickChips = currentProject?.blueprint
    ? [
        category === 'travel'
          ? { label: '➕ 3 More Tours', prompt: 'Add 3 more unique tour packages' }
          : category === 'foodorder' || category === 'restaurant'
          ? { label: '➕ 3 More Dishes', prompt: 'Add 3 more dishes' }
          : category === 'automotive'
          ? { label: '➕ 2 More Cars', prompt: 'Add 2 more cars' }
          : { label: '➕ More Items', prompt: 'Add 2 more items' },
        {
          label: currentProject.theme?.appearance === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode',
          prompt: currentProject.theme?.appearance === 'light' ? 'Switch to dark mode' : 'Switch to light mode',
        },
        { label: '🔄 Different Design', prompt: 'Make a completely different version of this website' },
        { label: '🚫 Minimal Images', prompt: 'Remove gallery and use minimal images only' },
        { label: '₹ INR Prices', prompt: 'Convert all prices to INR rupees' },
        { label: '✈️ Travel Site', prompt: 'Make a travel website with many tour packages, services, and contact section' },
      ]
    : [
        { label: '✈️ Travel Site', prompt: 'Make a complete travel website with many tour packages, services, and contact info' },
        { label: '🍔 Food Order', prompt: 'Make a food order website with interactive menu and cart' },
        { label: '🏎️ Car Showroom', prompt: 'Make a luxury car showroom website with inventory' },
        { label: '🏨 Resort Hotel', prompt: 'Make a luxury hotel website with rooms and suites' },
      ];

  return (
    <div className="flex flex-col h-full bg-slate-900/60 border-r border-slate-800">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-sm shadow-md">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-bold text-white leading-tight">Nexio AI</h3>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 flex items-center gap-1">
                <Cpu className="w-2.5 h-2.5" />
                {ollamaStatus?.connected && getOllamaSettings().enabled !== false ? 'Ollama Live' : 'Agent Studio'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Build new sites or edit the live website</p>
          </div>
        </div>

        <button
          onClick={handleToggleHandsFree}
          title={handsFreeMode ? 'Continuous Voice Dialogue Active' : 'Turn On Continuous Voice Loop'}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
            handsFreeMode
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-300'
          }`}
        >
          <Radio className={`w-3 h-3 ${handsFreeMode ? 'animate-pulse text-emerald-400' : ''}`} />
          <span className="hidden sm:inline">{handsFreeMode ? 'Auto ON' : 'Hands-Free'}</span>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[92%] rounded-2xl p-4 text-sm leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-600/20'
                  : m.isClarification
                  ? 'bg-amber-950/30 border border-amber-500/40 text-amber-100 rounded-bl-none shadow-md'
                  : 'bg-slate-800/90 border border-slate-700/80 text-slate-200 rounded-bl-none shadow-md'
              }`}
            >
              {m.sender === 'nexio' && (
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 text-indigo-400 text-xs font-bold">
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Nexio AI</span>
                  </div>
                  <button
                    onClick={() => handleReplayVoice(m.text)}
                    title="Speak message out loud"
                    className="p-1 rounded text-slate-400 hover:text-white transition"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <p className="whitespace-pre-line text-xs sm:text-sm">{m.text}</p>

              {m.question && (
                <div className="mt-3 pt-3 border-t border-slate-700/70">
                  <div className="text-xs font-bold text-amber-300 mb-2 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                    <span>{m.question}</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {(m.options || []).map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSelectOption(opt)}
                        className="text-left px-3 py-2 rounded-xl bg-slate-900/90 hover:bg-indigo-950/60 hover:border-indigo-500/40 border border-slate-700/90 text-xs font-medium text-white flex items-center justify-between group transition"
                      >
                        <span>{opt.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 transition transform group-hover:translate-x-0.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-indigo-300 px-3 py-2 bg-indigo-950/30 border border-indigo-500/20 rounded-xl w-fit">
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            <span>Thinking with Ollama ({ollamaStatus?.selectedModel})...</span>
          </div>
        )}

        {isGenerating && (
          <div className="border border-indigo-500/30 rounded-2xl p-4 space-y-3 shadow-lg bg-indigo-950/20">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>{generationLabel || 'Nexio AI Agent is building your website...'}</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Planning unique brand, theme &amp; domain content</span>
              </div>
              <div className={`flex items-center gap-2 ${generationStep >= 2 ? 'text-slate-300' : 'text-slate-500'}`}>
                {generationStep >= 2 ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <div className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                )}
                <span>Authoring packages / services / copy (anti-repeat active)</span>
              </div>
              <div className={`flex items-center gap-2 ${generationStep >= 3 ? 'text-slate-300' : 'text-slate-500'}`}>
                {generationStep >= 3 ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <div className="w-3.5 h-3.5 border-2 border-slate-600 rounded-full" />
                )}
                <span>Matching unique sub-topic images &amp; building interactive HTML</span>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {isAgentSpeaking && (
        <div className="px-4 py-2 bg-indigo-950/60 border-t border-indigo-500/40 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold">
            <Volume2 className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span>Nexio AI is speaking...</span>
          </div>
        </div>
      )}

      {isListening && (
        <div className="px-4 py-2.5 bg-red-950/40 border-t border-red-500/40 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs font-semibold text-red-300">Listening... Speak your command!</span>
          </div>
          <button onClick={handleToggleVoice} className="text-xs text-red-400 hover:text-red-300 font-bold">Done</button>
        </div>
      )}

      {/* Contextual Quick Actions */}
      <div className="p-2.5 border-t border-slate-800 bg-slate-950/60 overflow-x-auto">
        <div className="flex gap-1.5 pb-0.5">
          {quickChips.map((chip, idx) => (
            <button
              key={idx}
              disabled={isGenerating}
              onClick={() => handleProcessMessage(chip.prompt)}
              className="whitespace-nowrap px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 text-[11px] text-slate-300 font-medium transition shrink-0"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Bar */}
      <div className="p-3 border-t border-slate-800 bg-slate-950">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleProcessMessage();
          }}
          className="relative flex items-center gap-2"
        >
          <button
            type="button"
            onClick={handleToggleVoice}
            title={isListening ? 'Stop listening' : 'Start voice command'}
            className={`p-3 rounded-xl border transition flex items-center justify-center shrink-0 ${
              isListening
                ? 'bg-red-500 text-white border-red-400 shadow-lg shadow-red-500/40'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-indigo-400 hover:text-indigo-300'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              currentProject?.blueprint
                ? 'Edit site (e.g. "add 3 more tours") or build a new one...'
                : 'Say: "Make a travel website with many tour packages"'
            }
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isGenerating}
            className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition shrink-0 shadow-lg shadow-indigo-600/30"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1">
          <span>Every build uses unique content &amp; images</span>
          <span>Live editing enabled</span>
        </div>
      </div>
    </div>
  );
}
