/**
 * Nexio AI - Persistent History & Long-Term Memory Storage
 * Automatically stores all generated websites in browser localStorage.
 * Enables users to retrieve, restore, reload, and re-export any past website at any time.
 */

const STORAGE_KEY = 'nexio_ai_project_history_v1';
const MAX_HISTORY_ITEMS = 30;

export function getProjectHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to load history from localStorage:', e);
    return [];
  }
}

export function saveProjectToHistory(project, promptText) {
  if (!project || !project.brand) return null;

  try {
    const history = getProjectHistory();

    const historyItem = {
      id: project.id || `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      brand: project.brand,
      mode: project.mode,
      theme: project.theme,
      images: project.images,
      blueprint: project.blueprint || null,
      generatedBy: project.generatedBy || null,
      files: project.files,
      prompt: promptText || project.brand.headline || 'Custom Website',
      timestamp: Date.now(),
      dateFormatted: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      pageCount: Object.keys(project.files || {}).length,
    };

    // Filter out duplicate if same ID exists, then prepend new item
    const filtered = history.filter((item) => item.id !== historyItem.id);
    const updated = [historyItem, ...filtered].slice(0, MAX_HISTORY_ITEMS);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return historyItem;
  } catch (e) {
    console.error('Failed to save project to localStorage:', e);
    return null;
  }
}

export function deleteProjectFromHistory(id) {
  try {
    const history = getProjectHistory();
    const updated = history.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to delete project from history:', e);
    return [];
  }
}

export function clearAllHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  } catch (e) {
    console.error('Failed to clear history:', e);
    return [];
  }
}

export function findProjectInHistory(query) {
  const history = getProjectHistory();
  const q = (query || '').toLowerCase().trim();
  if (!q) return null;

  return history.find(
    (item) =>
      item.brand?.name?.toLowerCase().includes(q) ||
      item.prompt?.toLowerCase().includes(q) ||
      item.images?.category?.toLowerCase().includes(q)
  );
}
