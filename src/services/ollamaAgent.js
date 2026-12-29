/**
 * Nexio AI - Local Ollama LLM Agent Service
 * Connects to a local Ollama server (via Vite /ollama proxy to avoid CORS,
 * falling back to http://localhost:11434) to power true autonomous website
 * planning, unique content generation, iterative full-site editing, and chat.
 */

const SETTINGS_KEY = 'nexio_ai_ollama_settings_v1';

const DEFAULT_SETTINGS = {
  enabled: true,
  model: '',
  customUrl: '',
};

export function getOllamaSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveOllamaSettings(partial) {
  const next = { ...getOllamaSettings(), ...partial };
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

function getCandidateBaseUrls(customUrl = '') {
  const urls = [];
  if (customUrl && customUrl.trim()) {
    urls.push(customUrl.trim().replace(/\/+$/, ''));
  }
  // Prefer Vite dev proxy first to avoid browser CORS issues
  if (typeof window !== 'undefined' && window.location.protocol.startsWith('http')) {
    urls.push('/ollama');
  }
  urls.push('http://127.0.0.1:11434', 'http://localhost:11434');
  return [...new Set(urls)];
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function pickBestModel(models = [], preferred = '') {
  if (!models.length) return '';
  if (preferred && models.includes(preferred)) return preferred;
  const priority = ['qwen2.5', 'qwen3', 'llama3.2', 'llama3.1', 'llama3', 'gemma3', 'gemma2', 'mistral', 'phi', 'deepseek'];
  for (const prefix of priority) {
    const match = models.find((m) => m.toLowerCase().startsWith(prefix));
    if (match) return match;
  }
  return models[0];
}

/**
 * Safely extract and parse JSON returned by a local LLM.
 */
function safeParseJson(rawText) {
  if (!rawText || typeof rawText !== 'string') return null;
  let cleaned = rawText.trim();
  // Strip markdown code fences if present
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    // Try extracting the outermost JSON object
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

/**
 * Probes local Ollama availability and returns installed models.
 */
export async function checkOllamaStatus(customUrlOverride) {
  const settings = getOllamaSettings();
  const candidates = getCandidateBaseUrls(customUrlOverride ?? settings.customUrl);

  for (const baseUrl of candidates) {
    try {
      const res = await fetchWithTimeout(`${baseUrl}/api/tags`, { method: 'GET' }, 2500);
      if (!res.ok) continue;
      const data = await res.json();
      const models = Array.isArray(data?.models)
        ? data.models.map((m) => m.name).filter(Boolean)
        : [];
      if (models.length > 0 || res.ok) {
        return {
          connected: true,
          baseUrl,
          models,
          selectedModel: pickBestModel(models, settings.model),
          enabled: settings.enabled,
        };
      }
    } catch {
      // try next candidate
    }
  }

  return {
    connected: false,
    baseUrl: null,
    models: [],
    selectedModel: settings.model || '',
    enabled: settings.enabled,
  };
}

/**
 * Low-level Ollama chat completion helper.
 */
async function callOllamaChat({
  status,
  messages,
  jsonMode = true,
  temperature = 0.85,
  numPredict = 1800,
  timeoutMs = 60000,
}) {
  if (!status?.connected || !status?.baseUrl || !status?.selectedModel) {
    throw new Error('Ollama is not connected or no model is installed.');
  }

  const body = {
    model: status.selectedModel,
    messages,
    stream: false,
    options: {
      temperature,
      top_p: 0.92,
      num_predict: numPredict,
    },
  };
  if (jsonMode) body.format = 'json';

  const res = await fetchWithTimeout(
    `${status.baseUrl}/api/chat`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    },
    timeoutMs
  );

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Ollama error ${res.status}: ${errText || res.statusText}`);
  }

  const data = await res.json();
  return data?.message?.content || '';
}

const VALID_PALETTES = [
  'ocean', 'emerald', 'sunset', 'amber', 'indigo', 'violet',
  'rose', 'teal', 'gold', 'crimson', 'sky', 'lime',
];
const VALID_APPEARANCES = ['dark', 'light', 'warm'];
const VALID_LAYOUTS = ['split', 'centered', 'editorial'];
const VALID_SECTIONS = [
  'hero', 'metrics', 'showcase', 'services', 'about',
  'gallery', 'pricing', 'testimonials', 'faq', 'cta_banner', 'contact',
];

function sanitizeString(val, fallback = '') {
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : fallback;
}

/**
 * Uses Ollama to classify a user message intent when a project may already exist.
 */
export async function analyzeIntentWithOllama(userText, currentBlueprint, status) {
  const currentSummary = currentBlueprint
    ? `Current website: "${currentBlueprint.brand?.name}" (category: ${currentBlueprint.category}, theme: ${currentBlueprint.style?.palette}/${currentBlueprint.style?.appearance}, layout: ${currentBlueprint.style?.layoutVariant}, sections: ${(currentBlueprint.sections || []).join(', ')}, showcase items: ${(currentBlueprint.showcase?.items || []).length}).`
    : 'No website is currently loaded.';

  const systemPrompt = `You are Nexio AI's intent router. Respond ONLY with valid JSON.
Classify the user's message into one intent:
- "create": user wants to build a brand-new website (different topic or fresh site)
- "regenerate": user wants a completely different version/design of the CURRENT topic
- "edit": user wants to modify, customize, add, remove, restyle, rename, translate, or change currency/content/images of the CURRENT website
- "chat": user is asking a question, greeting, or chatting without requesting site changes
- "clarify": message is too vague (e.g. just "make a website")

JSON schema:
{
  "intent": "create|regenerate|edit|chat|clarify",
  "category": "travel|foodorder|restaurant|hotel|automotive|fitness|medical|dentist|realestate|legal|fashion|salon|yoga|bakery|cafe|agency|cyber|photography|education|ecommerce|wedding|portfolio|ngo|interior|petcare|music|custom",
  "mode": "single_page|multi_page|null",
  "topic": "short topic description",
  "reply": "helpful short conversational reply (1-2 sentences)"
}`;

  const raw = await callOllamaChat({
    status,
    jsonMode: true,
    temperature: 0.2,
    numPredict: 250,
    timeoutMs: 18000,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `${currentSummary}\nUser message: "${userText}"` },
    ],
  });

  return safeParseJson(raw);
}

/**
 * Generates a unique, richly populated Website Blueprint patch via Ollama.
 * Merges safely over a base blueprint so the site is ALWAYS 100% valid,
 * complete, responsive, and free of empty/broken fields.
 */
export async function generateBlueprintWithOllama({
  userPrompt,
  category,
  mode,
  baseBlueprint,
  avoidBrands = [],
  status,
  creativeSeed = Math.floor(Math.random() * 10000),
}) {
  const avoidList = avoidBrands.length ? avoidBrands.slice(0, 12).join(', ') : 'none';
  const showcaseLabel = baseBlueprint?.showcase?.label || 'Featured Offerings';
  const showcaseCount = Math.max(6, baseBlueprint?.showcase?.items?.length || 6);

  const systemPrompt = `You are Nexio AI, an elite autonomous web designer & copywriter.
Return ONLY valid JSON — no markdown, no explanation.
Creative rules:
1. Create a 100% ORIGINAL, realistic, memorable brand identity. NEVER reuse any name in this list: [${avoidList}].
2. Write deeply specific, authentic content tailored EXACTLY to the user's request (${userPrompt}).
3. For Travel websites, generate rich tour packages with real destinations, durations, prices, badges, and highlights.
   For Food Order / Restaurant / Ecommerce, generate realistic items with prices and tags.
   For Hotels / Real Estate / Automotive / Education / Fitness, generate realistic rooms / listings / cars / courses / plans with specs and prices.
4. Keep "imageTag" values short, concrete, visual nouns matching the item (e.g. "maldives beach", "swiss alps", "kyoto temple", "paris eiffel", "santorini greece", "safari kenya", "dubai desert", "bali tropical", "northern lights", "venice italy", "pizza margherita", "sushi platter", "burger", "supercar ferrari", "luxury suv").
5. Do NOT add unnecessary filler or mention "Nexio AI" inside the website's brand testimonials or story.
6. Vary style boldly using seed #${creativeSeed}.

Return JSON matching this exact structure:
{
  "brand": {
    "name": "Unique Brand Name",
    "tag": "Short tagline (5-9 words)",
    "headline": "Compelling Hero Headline (7-12 words)",
    "subheadline": "Hero subtitle (18-28 words)",
    "ctaPrimary": "Action button label (2-3 words)",
    "ctaSecondary": "Secondary button label (2-3 words)"
  },
  "style": {
    "palette": "${VALID_PALETTES.join('|')}",
    "appearance": "${VALID_APPEARANCES.join('|')}",
    "layoutVariant": "${VALID_LAYOUTS.join('|')}"
  },
  "imageDensity": "balanced|minimal|rich",
  "metrics": [
    { "value": "stat", "label": "short label" }
  ],
  "about": {
    "badge": "2-3 words",
    "heading": "About heading (6-10 words)",
    "story": "Authentic 2-3 sentence origin story",
    "pillars": [
      { "title": "Pillar title", "desc": "Short 1-sentence description" }
    ]
  },
  "servicesHeading": "Services section title",
  "servicesSubheading": "Short 1-sentence intro",
  "services": [
    { "title": "Service title", "desc": "20-word description", "icon": "fa-solid fa-compass", "imageTag": "visual keyword" }
  ],
  "showcase": {
    "badge": "2-3 words",
    "heading": "${showcaseLabel}",
    "subheading": "Short intro sentence",
    "actionLabel": "Book Now|Order Now|View Details|Reserve",
    "items": [
      {
        "title": "Item / Tour Package Title",
        "subtitle": "Location / Cuisine / Spec summary",
        "badge": "Best Seller|Popular|New|Luxury|Family",
        "duration": "e.g. 7 Days / 6 Nights or 30 min or 2025",
        "price": "$1,499",
        "rating": "4.9",
        "category": "Filter group (e.g. Europe, Asia, Beach, Adventure)",
        "desc": "Crisp 1-2 sentence description",
        "highlights": ["Highlight 1", "Highlight 2", "Highlight 3"],
        "imageTag": "specific visual destination or item keyword"
      }
    ]
  },
  "testimonials": [
    { "name": "Realistic Person Name", "role": "Role or City", "quote": "Authentic 1-2 sentence review", "rating": 5 }
  ],
  "faqs": [
    { "q": "Specific domain question?", "a": "Clear 1-2 sentence answer." }
  ],
  "contact": {
    "heading": "Contact heading",
    "subheading": "1 sentence inviting users to reach out",
    "address": "Realistic street address & city",
    "email": "hello@branddomain.com",
    "phone": "+1 (555) 234-5678",
    "hours": "Opening hours",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "submitLabel": "Submit button text"
  },
  "agentNote": "Short 1-sentence summary of what makes this website unique"
}

Generate ${showcaseCount} showcase items, 3 to 6 services, 3 pillars, 4 metrics, 3 testimonials, and 4 FAQs.`;

  const raw = await callOllamaChat({
    status,
    jsonMode: true,
    temperature: 0.9,
    numPredict: 2600,
    timeoutMs: 75000,
    messages: [
      { role: 'system', content: systemPrompt },
      {
        role: 'user',
        content: `Build a ${mode === 'multi_page' ? 'multi-page' : 'single-page'} ${category} website for: "${userPrompt}". Make sure the brand, copy, prices, and packages are completely fresh and unique.`,
      },
    ],
  });

  const parsed = safeParseJson(raw);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Ollama returned invalid JSON.');
  }

  return mergeOllamaPatchIntoBlueprint(baseBlueprint, parsed, { mode, allowFullOverwrite: true });
}

/**
 * Edits the CURRENT website blueprint using Ollama according to the user's request.
 */
export async function editBlueprintWithOllama({
  userCommand,
  currentBlueprint,
  status,
}) {
  const compactCurrent = {
    category: currentBlueprint.category,
    mode: currentBlueprint.mode,
    brand: currentBlueprint.brand,
    style: currentBlueprint.style,
    imageDensity: currentBlueprint.imageDensity || 'balanced',
    sections: currentBlueprint.sections,
    metrics: currentBlueprint.metrics,
    about: currentBlueprint.about,
    servicesHeading: currentBlueprint.servicesHeading,
    services: (currentBlueprint.services || []).map(({ title, desc, icon, imageTag }) => ({
      title, desc, icon, imageTag,
    })),
    showcase: {
      heading: currentBlueprint.showcase?.heading,
      subheading: currentBlueprint.showcase?.subheading,
      actionLabel: currentBlueprint.showcase?.actionLabel,
      items: (currentBlueprint.showcase?.items || []).map((it) => ({
        title: it.title,
        subtitle: it.subtitle,
        badge: it.badge,
        duration: it.duration,
        price: it.price,
        category: it.category,
        desc: it.desc,
        highlights: it.highlights,
        imageTag: it.imageTag,
      })),
    },
    pricing: currentBlueprint.pricing || null,
    testimonials: currentBlueprint.testimonials,
    faqs: currentBlueprint.faqs,
    contact: currentBlueprint.contact,
  };

  const systemPrompt = `You are Nexio AI, an autonomous website editor agent.
You receive the CURRENT website blueprint JSON and a user edit command.
Return ONLY a valid JSON PATCH containing ONLY the fields that should change (plus "agentNote" explaining what you changed in 1 sentence).
Rules:
- If the user says to change the theme/color, set "style.palette" to one of: ${VALID_PALETTES.join(', ')}.
- If the user says light/dark/warm mode, set "style.appearance" to one of: ${VALID_APPEARANCES.join(', ')}.
- If the user wants a different layout, set "style.layoutVariant" to one of: ${VALID_LAYOUTS.join(', ')}.
- If the user says "remove gallery" or "hide faq" or "put packages first" or "add pricing", update "sections" (valid ids: ${VALID_SECTIONS.join(', ')}).
- If the user says "less images" / "no unnecessary images" / "minimal images", set "imageDensity" to "minimal" and remove "gallery" from "sections".
- If the user says "add more packages/items/tours/dishes", set "appendShowcaseItems" as an array of NEW items (each with title, subtitle, badge, duration, price, rating, category, desc, highlights, imageTag).
- If the user wants to replace ALL packages/items (e.g. "only honeymoon packages" or "make everything budget friendly"), set "showcase.items" to the full new list.
- If the user wants to add a pricing table, set "pricing": { "heading": "...", "subheading": "...", "plans": [{ "name": "...", "price": "...", "period": "/person", "featured": true, "features": ["..."], "cta": "..." }] } and include "pricing" in "sections".
- If the user wants a promotional banner, set "ctaBanner": { "heading": "...", "subheading": "...", "ctaLabel": "..." } and include "cta_banner" in "sections".
- Keep prices, currency, language, and domain accurate to the user's request.
- Always include "agentNote" describing the exact changes made.`;

  const raw = await callOllamaChat({
    status,
    jsonMode: true,
    temperature: 0.65,
    numPredict: 2200,
    timeoutMs: 65000,
    messages: [
      { role: 'system', content: systemPrompt },
      {
        role: 'user',
        content: `CURRENT WEBSITE:\n${JSON.stringify(compactCurrent)}\n\nUSER EDIT COMMAND:\n"${userCommand}"`,
      },
    ],
  });

  const patch = safeParseJson(raw);
  if (!patch || typeof patch !== 'object') {
    throw new Error('Ollama returned invalid edit JSON.');
  }

  return {
    blueprint: mergeOllamaPatchIntoBlueprint(currentBlueprint, patch, { mode: currentBlueprint.mode }),
    agentNote: sanitizeString(patch.agentNote, `Updated your website based on: "${userCommand}".`),
  };
}

/**
 * Safely merges an Ollama JSON patch into an existing blueprint.
 */
function mergeOllamaPatchIntoBlueprint(base, patch, options = {}) {
  const next = JSON.parse(JSON.stringify(base));

  if (patch.brand && typeof patch.brand === 'object') {
    next.brand = {
      ...next.brand,
      name: sanitizeString(patch.brand.name, next.brand?.name),
      tag: sanitizeString(patch.brand.tag, next.brand?.tag),
      headline: sanitizeString(patch.brand.headline, next.brand?.headline),
      subheadline: sanitizeString(patch.brand.subheadline, next.brand?.subheadline),
      ctaPrimary: sanitizeString(patch.brand.ctaPrimary, next.brand?.ctaPrimary || 'Explore Now'),
      ctaSecondary: sanitizeString(patch.brand.ctaSecondary, next.brand?.ctaSecondary || 'Contact Us'),
    };
  }

  if (patch.style && typeof patch.style === 'object') {
    const palette = VALID_PALETTES.includes(patch.style.palette)
      ? patch.style.palette
      : next.style?.palette;
    const appearance = VALID_APPEARANCES.includes(patch.style.appearance)
      ? patch.style.appearance
      : next.style?.appearance;
    const layoutVariant = VALID_LAYOUTS.includes(patch.style.layoutVariant)
      ? patch.style.layoutVariant
      : next.style?.layoutVariant;
    next.style = { palette, appearance, layoutVariant };
  }

  if (['rich', 'balanced', 'minimal', 'none'].includes(patch.imageDensity)) {
    next.imageDensity = patch.imageDensity;
  }

  if (Array.isArray(patch.sections) && patch.sections.length > 0) {
    const filtered = patch.sections.filter((s) => VALID_SECTIONS.includes(s));
    if (filtered.length > 0) {
      if (!filtered.includes('hero')) filtered.unshift('hero');
      next.sections = [...new Set(filtered)];
    }
  }

  if (Array.isArray(patch.metrics) && patch.metrics.length >= 2) {
    next.metrics = patch.metrics
      .filter((m) => m && m.value && m.label)
      .slice(0, 4)
      .map((m) => ({ value: String(m.value), label: String(m.label) }));
  }

  if (patch.about && typeof patch.about === 'object') {
    next.about = {
      ...next.about,
      badge: sanitizeString(patch.about.badge, next.about?.badge || 'Our Story'),
      heading: sanitizeString(patch.about.heading, next.about?.heading),
      story: sanitizeString(patch.about.story, next.about?.story),
      pillars:
        Array.isArray(patch.about.pillars) && patch.about.pillars.length >= 2
          ? patch.about.pillars
              .filter((p) => p && p.title)
              .slice(0, 4)
              .map((p) => ({
                title: String(p.title),
                desc: sanitizeString(p.desc, ''),
              }))
          : next.about?.pillars || [],
    };
  }

  if (patch.servicesHeading) next.servicesHeading = sanitizeString(patch.servicesHeading, next.servicesHeading);
  if (patch.servicesSubheading) next.servicesSubheading = sanitizeString(patch.servicesSubheading, next.servicesSubheading);

  if (Array.isArray(patch.services) && patch.services.length >= 2) {
    next.services = patch.services
      .filter((s) => s && s.title)
      .slice(0, 6)
      .map((s) => ({
        title: String(s.title),
        desc: sanitizeString(s.desc, 'Tailored expert service designed around your needs.'),
        icon: sanitizeString(s.icon, 'fa-solid fa-sparkles'),
        imageTag: sanitizeString(s.imageTag, ''),
      }));
  }

  if (patch.showcase && typeof patch.showcase === 'object') {
    next.showcase = {
      ...next.showcase,
      badge: sanitizeString(patch.showcase.badge, next.showcase?.badge || 'Featured'),
      heading: sanitizeString(patch.showcase.heading, next.showcase?.heading),
      subheading: sanitizeString(patch.showcase.subheading, next.showcase?.subheading),
      actionLabel: sanitizeString(patch.showcase.actionLabel, next.showcase?.actionLabel || 'Book Now'),
      items:
        Array.isArray(patch.showcase.items) && patch.showcase.items.length > 0
          ? patch.showcase.items
              .filter((it) => it && it.title)
              .slice(0, 12)
              .map((it, idx) => normalizeShowcaseItem(it, idx))
          : next.showcase?.items || [],
    };
  }

  if (Array.isArray(patch.appendShowcaseItems) && patch.appendShowcaseItems.length > 0) {
    const existing = next.showcase?.items || [];
    const additions = patch.appendShowcaseItems
      .filter((it) => it && it.title)
      .slice(0, 6)
      .map((it, idx) => normalizeShowcaseItem(it, existing.length + idx));
    next.showcase = {
      ...(next.showcase || { heading: 'Featured Offerings', actionLabel: 'Book Now' }),
      items: [...existing, ...additions].slice(0, 14),
    };
    if (!next.sections.includes('showcase')) {
      const heroIdx = next.sections.indexOf('hero');
      next.sections.splice(heroIdx + 1, 0, 'showcase');
    }
  }

  if (patch.pricing && Array.isArray(patch.pricing.plans) && patch.pricing.plans.length > 0) {
    next.pricing = {
      heading: sanitizeString(patch.pricing.heading, 'Transparent Pricing Plans'),
      subheading: sanitizeString(patch.pricing.subheading, 'Choose the package that best fits your goals.'),
      plans: patch.pricing.plans.slice(0, 4).map((pl) => ({
        name: sanitizeString(pl.name, 'Standard'),
        price: sanitizeString(pl.price, '$99'),
        period: sanitizeString(pl.period, ''),
        featured: Boolean(pl.featured),
        features: Array.isArray(pl.features) ? pl.features.slice(0, 6).map(String) : [],
        cta: sanitizeString(pl.cta, 'Choose Plan'),
      })),
    };
    if (!next.sections.includes('pricing')) {
      const contactIdx = next.sections.indexOf('contact');
      next.sections.splice(contactIdx > 0 ? contactIdx : next.sections.length, 0, 'pricing');
    }
  }

  if (patch.ctaBanner && patch.ctaBanner.heading) {
    next.ctaBanner = {
      heading: sanitizeString(patch.ctaBanner.heading),
      subheading: sanitizeString(patch.ctaBanner.subheading, ''),
      ctaLabel: sanitizeString(patch.ctaBanner.ctaLabel, 'Get Started'),
    };
    if (!next.sections.includes('cta_banner')) {
      const contactIdx = next.sections.indexOf('contact');
      next.sections.splice(contactIdx > 0 ? contactIdx : next.sections.length, 0, 'cta_banner');
    }
  }

  if (Array.isArray(patch.testimonials) && patch.testimonials.length >= 2) {
    next.testimonials = patch.testimonials
      .filter((t) => t && t.name && t.quote)
      .slice(0, 4)
      .map((t) => ({
        name: String(t.name),
        role: sanitizeString(t.role, 'Verified Client'),
        quote: String(t.quote),
        rating: Math.min(5, Math.max(4, Number(t.rating) || 5)),
      }));
  }

  if (Array.isArray(patch.faqs) && patch.faqs.length >= 2) {
    next.faqs = patch.faqs
      .filter((f) => f && f.q && f.a)
      .slice(0, 8)
      .map((f) => ({ q: String(f.q), a: String(f.a) }));
  }

  if (patch.contact && typeof patch.contact === 'object') {
    next.contact = {
      ...next.contact,
      heading: sanitizeString(patch.contact.heading, next.contact?.heading),
      subheading: sanitizeString(patch.contact.subheading, next.contact?.subheading),
      address: sanitizeString(patch.contact.address, next.contact?.address),
      email: sanitizeString(patch.contact.email, next.contact?.email),
      phone: sanitizeString(patch.contact.phone, next.contact?.phone),
      hours: sanitizeString(patch.contact.hours, next.contact?.hours || 'Mon–Sat: 9:00 AM – 8:00 PM'),
      options:
        Array.isArray(patch.contact.options) && patch.contact.options.length > 0
          ? patch.contact.options.slice(0, 6).map(String)
          : next.contact?.options || ['General Inquiry'],
      submitLabel: sanitizeString(patch.contact.submitLabel, next.contact?.submitLabel || 'Send Message'),
    };
  }

  if (options.mode) next.mode = options.mode;
  next.generatedBy = `ollama:${statusModelLabel(patch)}`;
  next.agentNote = sanitizeString(patch.agentNote, '');
  next.updatedAt = Date.now();
  return next;
}

function statusModelLabel(patch) {
  return patch?.modelUsed || 'local-llm';
}

function normalizeShowcaseItem(it, idx) {
  return {
    id: it.id || `item_${Date.now()}_${idx}`,
    title: sanitizeString(it.title, `Featured Option ${idx + 1}`),
    subtitle: sanitizeString(it.subtitle, ''),
    badge: sanitizeString(it.badge, ''),
    duration: sanitizeString(it.duration, ''),
    price: sanitizeString(it.price, ''),
    rating: sanitizeString(String(it.rating || '4.9'), '4.9'),
    category: sanitizeString(it.category, 'All'),
    desc: sanitizeString(it.desc, ''),
    highlights: Array.isArray(it.highlights) ? it.highlights.slice(0, 4).map(String) : [],
    imageTag: sanitizeString(it.imageTag, it.title || ''),
    imageUrl: sanitizeString(it.imageUrl, ''),
  };
}

/**
 * General conversational reply via Ollama grounded in current website context.
 */
export async function chatWithOllama({ userText, currentBlueprint, status }) {
  const ctx = currentBlueprint
    ? `Currently open project: "${currentBlueprint.brand?.name}" (${currentBlueprint.category}, ${currentBlueprint.mode}, ${(currentBlueprint.showcase?.items || []).length} showcase items).`
    : 'No website is open yet.';

  const reply = await callOllamaChat({
    status,
    jsonMode: false,
    temperature: 0.7,
    numPredict: 320,
    timeoutMs: 25000,
    messages: [
      {
        role: 'system',
        content: `You are Nexio AI, a friendly, concise autonomous website builder agent. You can create ANY type of website (single or multi-page), generate unique content and tour packages/menus/catalogs, source suitable non-repeating images, and edit the live website on command. Reply in 2-4 crisp sentences. ${ctx}`,
      },
      { role: 'user', content: userText },
    ],
  });

  return (reply || '').trim();
}
