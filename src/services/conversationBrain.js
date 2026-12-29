/**
 * Nexio AI - Two-Way Conversational Intelligence Brain
 * Handles routing for:
 *  - Memory & history recall / restore
 *  - Conversational questions & greetings
 *  - Clarification for vague requests
 *  - Live full-website EDIT commands (theme, color, layout, packages, images, rename, contact, pricing, etc.)
 *  - Fresh REGENERATE commands (never repeats the same site!)
 *  - New website CREATE commands (single-page or multi-page)
 */

import { getProjectHistory, findProjectInHistory } from './historyStorage.js';

const EDIT_VERBS = [
  'change ', 'update ', 'modify ', 'edit ', 'rename ', 'replace ', 'switch to ',
  'make it ', 'make the ', 'add ', 'remove ', 'delete ', 'hide ', 'show ',
  'convert ', 'put ', 'move ', 'reorder ', 'turn off ', 'turn on ', 'use only ',
  'don\'t use ', 'dont use ', 'without ', 'less image', 'fewer image', 'minimal image',
  'no unnecessary', 'no gallery', 'light mode', 'dark mode', 'warm theme', 'light theme',
  'dark theme', 'in inr', 'to inr', 'in rupees', 'to rupees', 'in euro', 'to eur',
  'centered hero', 'editorial layout', 'split layout', 'only honeymoon', 'only budget',
  'only luxury', 'change color', 'change theme', 'more package', 'more tour', 'more dish',
  'more car', 'more room', 'more product', 'more course', 'pricing section', 'promo banner',
  'offer banner',
];

const REGENERATE_PHRASES = [
  'make another', 'different one', 'different version', 'new version', 'try again',
  'regenerate', 'make it different', 'change everything', 'redesign', 'completely different',
  'fresh design', 'not the same', 'repeat', 'another design', 'another style',
];

const NEW_TOPIC_WORDS = [
  'travel', 'tour', 'holiday', 'vacation', 'trip', 'food order', 'food delivery',
  'order food', 'restaurant', 'dining', 'bistro', 'hotel', 'resort', 'car', 'auto',
  'supercar', 'vehicle', 'gym', 'fitness', 'workout', 'yoga', 'clinic', 'doctor',
  'medical', 'hospital', 'dentist', 'dental', 'real estate', 'property', 'villa',
  'law', 'lawyer', 'legal', 'fashion', 'boutique', 'salon', 'spa', 'hair', 'beauty',
  'cafe', 'coffee', 'bakery', 'cake', 'agency', 'cyber', 'security', 'photo',
  'photography', 'school', 'college', 'academy', 'course', 'education', 'ecommerce',
  'e-commerce', 'online store', 'shop', 'wedding', 'portfolio', 'ngo', 'charity',
  'interior', 'furniture', 'pet', 'vet', 'music', 'band', 'concert', 'saas', 'startup',
];

export function isEditCommand(lower, currentProject) {
  if (!currentProject?.blueprint) return false;

  // Explicit rename / color / appearance / section / image edits always count as edit
  if (EDIT_VERBS.some((v) => lower.includes(v))) {
    // Unless user clearly asked to create a totally new topic website
    const startsCreate =
      lower.startsWith('make a ') ||
      lower.startsWith('create a ') ||
      lower.startsWith('build a ') ||
      lower.startsWith('generate a ') ||
      lower.startsWith('design a ');
    const mentionsDifferentTopic = NEW_TOPIC_WORDS.some(
      (w) => lower.includes(w) && w !== currentProject.blueprint.category
    );
    if (startsCreate && mentionsDifferentTopic && !lower.includes('instead') && !lower.includes('change')) {
      return false;
    }
    return true;
  }

  // If user directly enters email or phone change instruction
  if (/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(lower)) return true;

  return false;
}

export function processUserInput(input, currentMode, currentProject) {
  const text = (input || '').trim();
  const lower = text.toLowerCase();

  // 1. MEMORY & HISTORY RECALL
  if (
    lower.includes('history') ||
    lower.includes('past website') ||
    lower.includes('my websites') ||
    lower.includes('my projects') ||
    lower.includes('what did i make') ||
    lower.includes('what do you remember') ||
    lower.includes('show saved')
  ) {
    const history = getProjectHistory();
    if (history.length === 0) {
      return {
        type: 'chat',
        text: "I don't have any saved websites in memory yet. Ask me to build a travel site, food delivery app, car showroom, or anything else!",
        voiceText: "I don't have any saved websites yet. What would you like to build first?",
        options: [
          { label: '✈️ Travel & Tour Packages Site', mode: 'single_page', prompt: 'Make a complete travel website with many tour packages, services, and contact info' },
          { label: '🍔 Food Ordering Website', mode: 'single_page', prompt: 'Make a food order website with interactive menu and cart' },
        ],
      };
    }

    const summaryList = history
      .slice(0, 5)
      .map((p, idx) => {
        const modeLabel = p.mode === 'multi_page' ? 'Multi-Page' : 'Single-Page';
        return `${idx + 1}. **${p.brand?.name || 'Website'}** (${modeLabel}) — *${p.dateFormatted}*`;
      })
      .join('\n');

    return {
      type: 'chat',
      text: `I have **${history.length} website${history.length > 1 ? 's' : ''} saved in memory**:\n\n${summaryList}\n\nClick any item below to restore it:`,
      voiceText: `I have ${history.length} saved websites in memory.`,
      question: 'Which saved website would you like to restore?',
      options: history.slice(0, 4).map((p) => ({
        label: `🔄 Restore: ${p.brand?.name} (${p.mode === 'multi_page' ? 'Multi-Page' : 'Landing'})`,
        isRestore: true,
        projectToRestore: p,
        prompt: `Restore website ${p.brand?.name}`,
      })),
    };
  }

  // 2. SPECIFIC RESTORE COMMAND
  if (
    lower.startsWith('restore') ||
    lower.startsWith('load ') ||
    lower.startsWith('open past')
  ) {
    const query = lower
      .replace(/\b(restore|load|open past|website|site|my|the)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();

    const found = findProjectInHistory(query);
    if (found) {
      return {
        type: 'restore',
        project: found,
        text: `Restoring **${found.brand?.name}** with all ${found.pageCount} page(s) and curated images!`,
        voiceText: `Restoring ${found.brand?.name} from memory.`,
      };
    }
  }

  // 3. MODE SWITCH COMMAND (convert current site between single & multi-page)
  if (
    currentProject?.blueprint &&
    (lower.startsWith('switch to multi') ||
      lower.startsWith('make it multi') ||
      lower === 'multi page' ||
      lower === 'multi-page' ||
      lower.startsWith('change to multi'))
  ) {
    return {
      type: 'switch_mode',
      mode: 'multi_page',
      text: `Converting **${currentProject.brand?.name}** into a **Multi-Page Website** (Home, Packages/Menu, Services, About, Contact) — keeping all your content and images!`,
      voiceText: 'Converting your website into multi-page mode now.',
    };
  }
  if (
    currentProject?.blueprint &&
    (lower.startsWith('switch to single') ||
      lower.startsWith('make it single') ||
      lower === 'single page' ||
      lower === 'single-page' ||
      lower.startsWith('change to single'))
  ) {
    return {
      type: 'switch_mode',
      mode: 'single_page',
      text: `Converting **${currentProject.brand?.name}** into a **Single-Page Landing Page** with smooth scrolling sections!`,
      voiceText: 'Converting your website into single-page mode now.',
    };
  }

  // 4. REGENERATE FRESH VARIANT (explicitly never repeat!)
  if (currentProject?.blueprint && REGENERATE_PHRASES.some((ph) => lower.includes(ph))) {
    const promptForFresh = `${currentProject.blueprint.sourcePrompt || currentProject.blueprint.category} (${text})`;
    return {
      type: 'generate',
      isRegenerate: true,
      mode: currentProject.mode || currentMode,
      prompt: promptForFresh,
      categoryHint: currentProject.blueprint.category,
      text: `Got it! Creating a **completely fresh, different** ${currentProject.blueprint.category} website — new brand name, new color palette, new layout, fresh content, and unseen images!`,
      voiceText: 'Creating a completely fresh version with new design, content, and images.',
    };
  }

  // 5. LIVE FULL-SITE EDIT COMMANDS
  if (isEditCommand(lower, currentProject)) {
    return {
      type: 'edit',
      command: text,
      text: `Applying your changes to **${currentProject.brand?.name}**...`,
      voiceText: 'Updating your website now.',
    };
  }

  // 6. GREETINGS
  if (
    lower === 'hi' ||
    lower === 'hello' ||
    lower === 'hey' ||
    lower === 'hey nexio' ||
    lower.startsWith('hello nexio') ||
    lower.startsWith('good morning') ||
    lower.startsWith('good evening')
  ) {
    return {
      type: 'chat',
      text: "Hello! I am **Nexio AI** — your autonomous website builder powered by local **Ollama AI** + curated sub-topic images.\n\nTell me **any website** to create (e.g. Travel with tour packages, Food Order with cart, Cars, Hotels, Clinics, Stores), OR tell me how to **change the current site** (colors, theme, packages, images, text, layout)!",
      voiceText: 'Hello! I am Nexio AI. Tell me what website to build or edit.',
      question: 'Try one of these:',
      options: [
        { label: '✈️ Travel Website (Tour Packages)', mode: 'single_page', prompt: 'Make a complete travel website with many tour packages, services, pricing, and contact section' },
        { label: '🍔 Food Order Website (Live Cart)', mode: 'single_page', prompt: 'Make a food order website with interactive menu and add-to-cart' },
        { label: '🏎️ Luxury Car Showroom (Multi-Page)', mode: 'multi_page', prompt: 'Make a luxury car showroom multi-page website with inventory and test drive booking' },
      ],
    };
  }

  // 7. HELP / CAPABILITIES / OLLAMA INFO
  if (
    lower.includes('who are you') ||
    lower.includes('what can you do') ||
    lower.includes('how do you work') ||
    lower.includes('ollama')
  ) {
    return {
      type: 'chat',
      text: "I am **Nexio AI**, powered by your **local Ollama LLM** (`qwen2.5:3b` or any model you select in the top bar) + a Smart Multi-Variant Blueprint Engine.\n\n• **Create ANY website**: Travel with many tour packages, Food Order with live cart, Restaurants, Cars, Hotels, Real Estate, Clinics, Schools, Ecommerce, Weddings, Portfolios & more.\n• **Never repeats**: Tracks recently used brands, palettes, layouts, and image IDs so every build is unique.\n• **Suitable images only**: Sub-topic tagged matching (e.g. Maldives gets a beach, Swiss Alps gets mountains) with zero duplicate photos and optional minimal/no-image mode.\n• **Full live editing**: Say *\"switch to light mode\"*, *\"add 3 more tour packages\"*, *\"convert prices to INR\"*, *\"remove gallery\"*, or *\"rename to SkyTrips\"*!",
      voiceText: 'I am Nexio AI powered by your local Ollama model. I build unique websites with matching images and can edit the full site anytime.',
      options: [
        { label: '✈️ Build Travel Website', mode: 'single_page', prompt: 'Make a travel website with many tour packages and full travel services' },
        { label: '🔄 Explain Single vs Multi-Page', prompt: 'What is the difference between single-page and multi-page?' },
      ],
    };
  }

  // 8. IMAGE OPTIMIZATION QUESTION
  if (
    lower.includes('image') &&
    (lower.includes('how') || lower.includes('where') || lower.includes('source') || lower.includes('optimize'))
  ) {
    return {
      type: 'chat',
      text: "Every website uses my **Verified Sub-Topic Image Registry**:\n\n• **Strict topic matching** — a Swiss Alps tour gets alpine lakes, Maldives gets overwater beaches, Pizza gets pizza, Ferrari gets a red supercar.\n• **Zero duplicates** — no image is ever reused in two sections of the same website.\n• **Anti-repeat memory** — generating the same site type multiple times picks fresh, unseen photos.\n• **No unnecessary images** — just say *\"remove gallery\"* or *\"minimal images\"* anytime!",
      voiceText: 'I select strictly topic-matched photos with zero duplicates and remember used photos so future websites stay fresh.',
    };
  }

  // 9. SINGLE VS MULTI PAGE EXPLANATION
  if (
    (lower.includes('difference') || lower.includes('which is better')) &&
    (lower.includes('page') || lower.includes('single') || lower.includes('multi'))
  ) {
    return {
      type: 'chat',
      text: "**Single-Page**: Everything flows on one fast page (Hero, Stats, Tour Packages/Menu/Inventory, Services, About, Pricing, Gallery, Reviews, FAQ, Contact).\n\n**Multi-Page**: Generates separate linked HTML pages (`index.html`, `packages.html`/`menu.html`/`inventory.html`, `services.html`, `about.html`, `contact.html`) with live tab switching in preview and full ZIP export!",
      voiceText: 'Single-page puts every section on one scrollable page. Multi-page creates separate Home, Packages, Services, About, and Contact pages.',
    };
  }

  // 10. VAGUE REQUESTS
  const isVague =
    [
      'make a website', 'create a website', 'build a website', 'make a site',
      'build a site', 'new website', 'website', 'generate', 'build', 'start',
    ].includes(lower) || lower.length < 4;

  if (isVague) {
    return {
      type: 'clarification',
      text: "I'd love to build a unique website for you! Tell me:\n\n1. **What kind of website?** (e.g. Travel agency with tour packages, Food ordering, Restaurant, Car showroom, Hotel, Gym, Clinic, Ecommerce)\n2. **Any special preference?** (Light/Dark/Warm theme, brand name, colors, honeymoon/budget focus, minimal images)\n3. **Single-Page or Multi-Page?**",
      voiceText: 'What type of website would you like me to build, and do you prefer single-page or multi-page?',
      question: 'Quick start ideas:',
      options: [
        { label: '✈️ Travel Website w/ Tour Packages', mode: 'single_page', prompt: 'Make a complete travel website with many tour packages, travel services, and contact section' },
        { label: '🍔 Food Order Website w/ Cart', mode: 'single_page', prompt: 'Make a food order website with interactive menu and cart' },
        { label: '🍽️ Fine Dining Restaurant', mode: 'multi_page', prompt: 'Make a multi-page restaurant website with chef menu and table reservation' },
        { label: '🏎️ Luxury Car Showroom', mode: 'single_page', prompt: 'Make a luxury car showroom website with vehicle inventory and test drive booking' },
      ],
    };
  }

  // 11. DEFAULT -> CREATE NEW UNIQUE WEBSITE
  let detectedMode = currentMode;
  if (lower.includes('multi page') || lower.includes('multi-page') || lower.includes('multiple page') || lower.includes('separate page')) {
    detectedMode = 'multi_page';
  } else if (lower.includes('single page') || lower.includes('single-page') || lower.includes('one page') || lower.includes('landing page')) {
    detectedMode = 'single_page';
  }

  return {
    type: 'generate',
    mode: detectedMode,
    prompt: text,
    text: `Building a unique **${detectedMode === 'multi_page' ? 'Multi-Page Website' : 'Single-Page Website'}** for: *"${text}"*...`,
    voiceText: `Building a unique website for ${text.slice(0, 40)}.`,
  };
}
