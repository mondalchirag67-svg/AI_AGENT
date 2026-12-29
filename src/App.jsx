import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import NexioChat from './components/NexioChat';
import WebsitePreview from './components/WebsitePreview';
import CodeInspector from './components/CodeInspector';
import ImageOptimizationModal from './components/ImageOptimizationModal';
import HistoryDrawer from './components/HistoryDrawer';
import {
  renderWebsiteFromBlueprint,
  refreshImagesAndRender,
} from './services/websiteGenerator';
import {
  buildBaseBlueprint,
  editBlueprintDeterministic,
  getUsedBrandsLedger,
} from './services/siteBlueprints';
import {
  checkOllamaStatus,
  generateBlueprintWithOllama,
  editBlueprintWithOllama,
  getOllamaSettings,
} from './services/ollamaAgent';
import { voiceAgent } from './services/voiceAgent';
import {
  getProjectHistory,
  saveProjectToHistory,
  deleteProjectFromHistory,
  clearAllHistory,
} from './services/historyStorage';
import { Eye, Code, Image as ImageIcon } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [project, setProject] = useState(null);
  const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'code'
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(1);
  const [generationLabel, setGenerationLabel] = useState('');
  const [requestedMode, setRequestedMode] = useState('single_page'); // 'single_page' | 'multi_page'
  const [isSoundOn, setIsSoundOn] = useState(true);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState(() => getProjectHistory());
  const [ollamaStatus, setOllamaStatus] = useState({
    connected: false,
    baseUrl: null,
    models: [],
    selectedModel: '',
    enabled: true,
  });

  const refreshOllama = useCallback(async (customUrlOverride) => {
    const status = await checkOllamaStatus(customUrlOverride);
    setOllamaStatus(status);
    return status;
  }, []);

  useEffect(() => {
    refreshOllama();

    const existing = getProjectHistory();
    if (existing && existing.length > 0) {
      setProject(existing[0]);
      setRequestedMode(existing[0].mode || 'single_page');
    } else {
      // Initial live showcase (silent, fast deterministic blueprint so studio is alive instantly)
      const bp = buildBaseBlueprint(
        'Make a complete travel website with many tour packages, travel services, and contact section',
        'travel',
        'single_page'
      );
      const generated = renderWebsiteFromBlueprint(bp);
      setProject(generated);
      saveProjectToHistory(generated, bp.sourcePrompt);
      setHistory(getProjectHistory());
    }
  }, [refreshOllama]);

  const handleToggleSound = () => {
    const newState = voiceAgent.toggleSound();
    setIsSoundOn(newState);
  };

  const handleReset = () => {
    setProject(null);
    voiceAgent.speak('Workspace cleared. What website should we build next?');
  };

  const handleRestoreProject = (historicProject) => {
    if (!historicProject) return;
    setProject(historicProject);
    setRequestedMode(historicProject.mode || 'single_page');
    setActiveTab('preview');
    if (isSoundOn) {
      voiceAgent.speak(`Loaded ${historicProject.brand?.name || 'website'} from memory.`);
    }
  };

  const handleDeleteProject = (id) => {
    setHistory(deleteProjectFromHistory(id));
  };

  const handleClearAllHistory = () => {
    setHistory(clearAllHistory());
  };

  /**
   * Autonomous Website Generation:
   * 1. Builds a fresh, anti-repeat Base Blueprint (guarantees valid schema + unique style/brand).
   * 2. If local Ollama is running & enabled, asks Ollama to author ORIGINAL brand, copy,
   *    tour packages/menu/inventory, FAQs, testimonials, and contact info.
   * 3. Matches strictly suitable, deduplicated, unseen sub-topic images.
   * 4. Renders responsive single-page or multi-page HTML and persists to history!
   */
  const handleGenerateWebsite = async (
    promptText,
    explicitMode = null,
    speakOutLoud = true,
    options = {}
  ) => {
    const mode = explicitMode || requestedMode;
    setIsGenerating(true);
    setGenerationStep(1);

    const status = await refreshOllama();
    const useOllama = status.connected && getOllamaSettings().enabled !== false && Boolean(status.selectedModel);

    setGenerationLabel(
      useOllama
        ? `Ollama (${status.selectedModel}) is designing a unique website...`
        : 'Smart Multi-Variant Engine is crafting a unique website...'
    );

    if (speakOutLoud && isSoundOn) {
      voiceAgent.speak(`Designing a unique website for ${promptText.slice(0, 40)}.`);
    }

    try {
      let blueprint = buildBaseBlueprint(promptText, options.categoryHint || null, mode);
      setGenerationStep(2);

      let engineTag = 'Smart Blueprint Engine';
      let note = '';

      if (useOllama) {
        try {
          const ledger = getUsedBrandsLedger();
          const avoidBrands = ledger[blueprint.category]?.names || [];
          const llmBp = await generateBlueprintWithOllama({
            userPrompt: promptText,
            category: blueprint.category,
            mode,
            baseBlueprint: blueprint,
            avoidBrands,
            status,
          });
          llmBp.generatedBy = `ollama:${status.selectedModel}`;
          blueprint = llmBp;
          engineTag = `Ollama (${status.selectedModel})`;
          note = llmBp.agentNote || '';
        } catch (err) {
          console.warn('Ollama generation failed, using Smart Blueprint Engine:', err);
          note = 'Ollama took too long or returned invalid JSON, so I built this using the Smart Blueprint Engine with unique copy and images.';
        }
      }

      setGenerationStep(3);
      const generated = renderWebsiteFromBlueprint(blueprint);
      setProject(generated);
      setActiveTab('preview');

      saveProjectToHistory(generated, promptText);
      setHistory(getProjectHistory());

      if (speakOutLoud && isSoundOn) {
        voiceAgent.speak(`Your website for ${generated.brand.name} is ready!`);
      }

      try {
        confetti({ particleCount: 45, spread: 65, origin: { y: 0.6 } });
      } catch {}

      const itemCount = blueprint.showcase?.items?.length || 0;
      const imgCount = generated.images?.totalUniqueImages || 0;
      const summary =
        `**${generated.brand.name}** is live! (*${engineTag}*)\n` +
        `• Theme: **${generated.theme.accentName}** • Layout: **${generated.theme.layoutVariant}**\n` +
        `• Content: **${(blueprint.services || []).length} services**${itemCount ? `, **${itemCount} ${blueprint.showcase?.badge?.toLowerCase() || 'items'}**` : ''}, **${(blueprint.faqs || []).length} FAQs**\n` +
        `• Media: **${imgCount} unique topic-matched image(s)** (zero duplicates)\n` +
        (note ? `\n_${note}_` : '') +
        `\n\nYou can now tell me **any change** (e.g. *"switch to light mode"*, *"add 3 more packages"*, *"convert prices to INR"*, *"remove gallery"*).`;

      return { summary, brandName: generated.brand.name };
    } finally {
      setIsGenerating(false);
      setGenerationStep(1);
      setGenerationLabel('');
    }
  };

  /**
   * Live Full-Site Modification:
   * Uses local Ollama to patch the current Website Blueprint according to the user's
   * exact requirements, or falls back to the Smart Deterministic Editor!
   */
  const handleEditWebsite = async (commandText) => {
    if (!project?.blueprint) {
      return { note: 'No website is open yet. Ask me to build one first!' };
    }

    setIsGenerating(true);
    setGenerationStep(1);

    const status = await refreshOllama();
    const useOllama = status.connected && getOllamaSettings().enabled !== false && Boolean(status.selectedModel);
    setGenerationLabel(
      useOllama
        ? `Ollama (${status.selectedModel}) is updating your website...`
        : 'Applying changes to your website...'
    );

    try {
      let updatedBlueprint = null;
      let agentNote = '';
      let engineLabel = '';

      if (useOllama) {
        try {
          setGenerationStep(2);
          const edited = await editBlueprintWithOllama({
            userCommand: commandText,
            currentBlueprint: project.blueprint,
            status,
          });
          updatedBlueprint = edited.blueprint;
          updatedBlueprint.generatedBy = `ollama:${status.selectedModel}`;
          agentNote = edited.agentNote;
          engineLabel = `Ollama ${status.selectedModel}`;
        } catch (err) {
          console.warn('Ollama edit failed, falling back to Smart Editor:', err);
        }
      }

      if (!updatedBlueprint) {
        setGenerationStep(2);
        const det = editBlueprintDeterministic(project.blueprint, commandText);
        updatedBlueprint = det.blueprint;
        agentNote = det.agentNote;
        engineLabel = det.matched ? 'Smart Editor' : 'Info';
      }

      setGenerationStep(3);

      // Re-resolve images if imageDensity changed, items were added/replaced, or gallery toggled
      const prevItemsLen = (project.blueprint.showcase?.items || []).length;
      const nextItemsLen = (updatedBlueprint.showcase?.items || []).length;
      const prevDensity = project.blueprint.imageDensity;
      const nextDensity = updatedBlueprint.imageDensity;
      const galleryChanged =
        (project.blueprint.sections || []).includes('gallery') !==
        (updatedBlueprint.sections || []).includes('gallery');
      const itemsChanged =
        prevItemsLen !== nextItemsLen ||
        JSON.stringify((project.blueprint.showcase?.items || []).map((i) => i.title)) !==
          JSON.stringify((updatedBlueprint.showcase?.items || []).map((i) => i.title));

      const needsMediaRefresh = prevDensity !== nextDensity || galleryChanged || itemsChanged;
      const rendered = refreshImagesAndRender(updatedBlueprint, {
        keepExistingMedia: !needsMediaRefresh,
      });

      setProject(rendered);
      setActiveTab('preview');
      saveProjectToHistory(rendered, `Edit: ${commandText}`);
      setHistory(getProjectHistory());

      return { note: agentNote, engineLabel };
    } finally {
      setIsGenerating(false);
      setGenerationStep(1);
      setGenerationLabel('');
    }
  };

  /**
   * Switches the current website between single_page and multi_page WITHOUT losing content/edits!
   */
  const handleSwitchMode = (nextMode) => {
    if (!project?.blueprint) return;
    const updatedBp = { ...project.blueprint, mode: nextMode, updatedAt: Date.now() };
    const rendered = refreshImagesAndRender(updatedBp, { keepExistingMedia: true });
    setProject(rendered);
    setRequestedMode(nextMode);
    saveProjectToHistory(rendered, `Converted to ${nextMode}`);
    setHistory(getProjectHistory());
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Navbar
        onReset={handleReset}
        isSoundOn={isSoundOn}
        onToggleSound={handleToggleSound}
        currentProject={project}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={history.length}
        ollamaStatus={ollamaStatus}
        onRefreshOllama={refreshOllama}
      />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        <div className="w-full md:w-[420px] lg:w-[480px] h-[45vh] md:h-full shrink-0 flex flex-col z-10 border-b md:border-b-0">
          <NexioChat
            onGenerate={handleGenerateWebsite}
            onEdit={handleEditWebsite}
            onSwitchMode={handleSwitchMode}
            isGenerating={isGenerating}
            generationStep={generationStep}
            generationLabel={generationLabel}
            currentMode={requestedMode}
            setRequestedMode={setRequestedMode}
            currentProject={project}
            isSoundOn={isSoundOn}
            onRestoreProject={handleRestoreProject}
            ollamaStatus={ollamaStatus}
          />
        </div>

        <div className="flex-1 flex flex-col h-[55vh] md:h-full overflow-hidden bg-slate-950">
          <div className="h-12 border-b border-slate-800 bg-slate-900/60 px-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeTab === 'preview'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live Responsive Preview</span>
              </button>

              <button
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeTab === 'code'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>Code &amp; Export</span>
              </button>
            </div>

            {project && (
              <button
                onClick={() => setIsImageModalOpen(true)}
                className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  Image Report ({project.images?.totalUniqueImages ?? 0} unique)
                </span>
              </button>
            )}
          </div>

          <div className="flex-1 flex overflow-hidden">
            {activeTab === 'preview' ? (
              <WebsitePreview
                project={project}
                onOpenImageInspector={() => setIsImageModalOpen(true)}
              />
            ) : (
              <CodeInspector project={project} />
            )}
          </div>
        </div>
      </div>

      <ImageOptimizationModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        project={project}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onRestoreProject={handleRestoreProject}
        onDeleteProject={handleDeleteProject}
        onClearAllHistory={handleClearAllHistory}
      />
    </div>
  );
}
