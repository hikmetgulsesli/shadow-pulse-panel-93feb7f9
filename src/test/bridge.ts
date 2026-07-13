// Test bridge: exposes Shadow Pulse Panel app-shell state and action handlers
// on `window.app` so integration tests and Playwright probes can read
// active screen/route, selected record, counts, storage status, last error,
// and active panel without depending on React internals.

import type {
  ShadowPulseAppActions,
  ShadowPulseAppState,
  ShadowPulseStoreApi,
} from "../features/shadow-pulse-panel/shadow-pulse-panel.types";

export interface ShadowPulseTestBridge {
  readonly state: ShadowPulseAppState;
  readonly actions: ShadowPulseAppActions;
}

declare global {
  interface Window {
    app?: ShadowPulseTestBridge & {
      hydrate?: (api: ShadowPulseStoreApi) => void;
    };
  }
}

const APP_KEY = "app";

function emptyBridge(): ShadowPulseTestBridge {
  return {
    state: {
      activeSurface: "SURF_STATUS_UTILITY",
      activePanel: "status",
      selectedItemId: null,
      itemCount: 0,
      storageStatus: "idle",
      lastError: null,
    },
    actions: {
      setActiveSurface: () => undefined,
      setActivePanel: () => undefined,
      selectItem: () => undefined,
      toggleItemChecked: () => undefined,
      refresh: () => undefined,
      clearError: () => undefined,
    },
  };
}

export function installShadowPulseTestBridge(): ShadowPulseTestBridge {
  if (typeof globalThis === "undefined") {
    return emptyBridge();
  }
  const existing = (globalThis as { app?: ShadowPulseTestBridge }).app;
  if (existing && typeof existing === "object") {
    return existing;
  }
  const bridge = emptyBridge();
  (globalThis as unknown as { app: ShadowPulseTestBridge }).app = bridge;
  return bridge;
}

export function attachStoreToBridge(api: ShadowPulseStoreApi): void {
  const win = globalThis as unknown as Window;
  if (!win.app) {
    installShadowPulseTestBridge();
  }
  const current = win.app;
  if (current) {
    const bridge = current as {
      state: ShadowPulseAppState;
      actions: ShadowPulseAppActions;
      hydrate?: (next: ShadowPulseStoreApi) => void;
    };
    bridge.state = api.state;
    bridge.actions = api.actions;
    bridge.hydrate = (next: ShadowPulseStoreApi) => {
      bridge.state = next.state;
      bridge.actions = next.actions;
    };
  }
}

export function detachShadowPulseTestBridge(): void {
  if (typeof globalThis === "undefined") return;
  delete (globalThis as { app?: ShadowPulseTestBridge }).app;
}

export const SHADOW_PULSE_APP_BRIDGE_KEY = APP_KEY;
