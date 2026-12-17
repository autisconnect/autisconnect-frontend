import { DEMO_STATE_STORAGE_KEY } from './config';
import { createInitialDemoState, cloneDemoValue } from './fixtures';
let cachedState;
export function getDemoState() {
  if (cachedState) return cachedState;
  try {
    const value = typeof window !== 'undefined' ? window.sessionStorage.getItem(DEMO_STATE_STORAGE_KEY) : null;
    cachedState = value ? JSON.parse(value) : createInitialDemoState();
  } catch { cachedState = createInitialDemoState(); }
  return cachedState;
}
export function updateDemoState(updater) {
  const current = getDemoState();
  updater(current);
  try { if (typeof window !== 'undefined') window.sessionStorage.setItem(DEMO_STATE_STORAGE_KEY, JSON.stringify(current)); } catch {}
  return current;
}
export function resetDemoState() {
  cachedState = createInitialDemoState();
  try { if (typeof window !== 'undefined') window.sessionStorage.setItem(DEMO_STATE_STORAGE_KEY, JSON.stringify(cachedState)); } catch {}
  return cloneDemoValue(cachedState);
}
