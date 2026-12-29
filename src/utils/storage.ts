import { AppStorageState } from '../types';

const STORAGE_KEY = 'eddigital_learnhub_state_v1';

const DEFAULT_STATE: AppStorageState = {
  user: null,
  enrollments: [],
};

export function loadAppState(): AppStorageState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppStorageState>;
    return {
      user: parsed.user ?? null,
      enrollments: Array.isArray(parsed.enrollments) ? parsed.enrollments : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveAppState(state: AppStorageState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}
