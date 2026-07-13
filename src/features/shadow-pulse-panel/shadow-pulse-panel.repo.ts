// Persistence adapter for the Shadow Pulse Panel.
// Reads/writes preferences and items to localStorage when available.
// Falls back to in-memory storage in non-browser / SSR / jsdom environments
// and reports recoverable errors when stored data is corrupted.

import {
  FIXTURE_PERSISTED_STATE,
  FIXTURE_STORAGE_KEY,
} from "../../__fixtures__/shadow-pulse-panel.fixture";
import type {
  ShadowPulseItem,
  ShadowPulsePersistedState,
  ShadowPulsePreferences,
  ShadowPulseStorageStatus,
} from "./shadow-pulse-panel.types";

export interface ShadowPulseLoadResult {
  readonly state: ShadowPulsePersistedState;
  readonly status: ShadowPulseStorageStatus;
  readonly errorMessage?: string;
}

function getStorage(): Storage | null {
  if (typeof globalThis === "undefined") return null;
  try {
    if (typeof globalThis.localStorage !== "undefined") {
      return globalThis.localStorage;
    }
  } catch {
    // jsdom may throw on localStorage access in some environments.
  }
  return null;
}

function safeParse(raw: string | null): ShadowPulsePersistedState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ShadowPulsePersistedState>;
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !parsed.preferences ||
      typeof parsed.preferences !== "object" ||
      !Array.isArray(parsed.items)
    ) {
      return null;
    }
    const prefs = parsed.preferences as Partial<ShadowPulsePreferences>;
    if (
      typeof prefs.activeSurface !== "string" ||
      typeof prefs.activePanel !== "string" ||
      typeof prefs.notify !== "boolean"
    ) {
      return null;
    }
    const items: ShadowPulseItem[] = parsed.items
      .filter(
        (entry): entry is Partial<ShadowPulseItem> =>
          entry !== null && typeof entry === "object",
      )
      .map((item) => {
        if (
          typeof item.id !== "string" ||
          typeof item.kind !== "string" ||
          typeof item.label !== "string" ||
          typeof item.checked !== "boolean" ||
          typeof item.createdAt !== "number"
        ) {
          throw new Error("invalid item shape");
        }
        return {
          id: item.id,
          kind: item.kind as ShadowPulseItem["kind"],
          label: item.label,
          checked: item.checked,
          createdAt: item.createdAt,
        };
      });
    return {
      preferences: {
        activeSurface: prefs.activeSurface as ShadowPulsePreferences["activeSurface"],
        activePanel: prefs.activePanel as ShadowPulsePreferences["activePanel"],
        notify: prefs.notify,
      },
      items,
    };
  } catch {
    return null;
  }
}

export function loadPersistedState(
  storageKey: string = FIXTURE_STORAGE_KEY,
): ShadowPulseLoadResult {
  const storage = getStorage();
  if (!storage) {
    return {
      state: cloneDefaultState(),
      status: "unavailable",
      errorMessage: "localStorage is not available; using in-memory state.",
    };
  }
  let raw: string | null = null;
  try {
    raw = storage.getItem(storageKey);
  } catch {
    return {
      state: cloneDefaultState(),
      status: "unavailable",
      errorMessage: "Unable to read localStorage; using in-memory state.",
    };
  }
  const parsed = safeParse(raw);
  if (!parsed) {
    if (raw) {
      return {
        state: cloneDefaultState(),
        status: "corrupted",
        errorMessage: "Persisted state was corrupted; restored defaults.",
      };
    }
    return { state: cloneDefaultState(), status: "ready" };
  }
  return { state: parsed, status: "ready" };
}

export function savePersistedState(
  state: ShadowPulsePersistedState,
  storageKey: string = FIXTURE_STORAGE_KEY,
): { ok: boolean; errorMessage?: string } {
  const storage = getStorage();
  if (!storage) {
    return { ok: false, errorMessage: "localStorage is not available." };
  }
  try {
    storage.setItem(storageKey, JSON.stringify(state));
    return { ok: true };
  } catch {
    return { ok: false, errorMessage: "Unable to write localStorage." };
  }
}

export function clearPersistedState(
  storageKey: string = FIXTURE_STORAGE_KEY,
): { ok: boolean } {
  const storage = getStorage();
  if (!storage) return { ok: false };
  try {
    storage.removeItem(storageKey);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export function cloneDefaultState(): ShadowPulsePersistedState {
  return {
    preferences: { ...FIXTURE_PERSISTED_STATE.preferences },
    items: FIXTURE_PERSISTED_STATE.items.map((item) => ({ ...item })),
  };
}
