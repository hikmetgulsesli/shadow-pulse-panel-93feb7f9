// Shadow Pulse Panel — shared app shell store.
// Owns app-level state (active surface, selected item, counts, storage
// status, last error, active panel) and exposes stable action handlers for
// screen-owner stories. State is persisted via the repo adapter and
// restored with a recoverable fallback when corrupted.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  loadPersistedState,
  savePersistedState,
} from "./shadow-pulse-panel.repo";
import type {
  ShadowPulseAppActions,
  ShadowPulseAppState,
  ShadowPulseItem,
  ShadowPulsePanelId,
  ShadowPulseStorageStatus,
  ShadowPulseStoreApi,
  ShadowPulseSurfaceId,
} from "./shadow-pulse-panel.types";

const ShadowPulseStoreContext = createContext<ShadowPulseStoreApi | null>(null);

interface ShadowPulseStoreProviderProps {
  readonly children: ReactNode;
  readonly initialStorageKey?: string;
}

interface InternalState {
  readonly activeSurface: ShadowPulseSurfaceId;
  readonly activePanel: ShadowPulsePanelId;
  readonly selectedItemId: string | null;
  readonly items: ReadonlyArray<ShadowPulseItem>;
  readonly storageStatus: ShadowPulseStorageStatus;
  readonly lastError: ShadowPulseAppState["lastError"];
}

function computeState(internal: InternalState): ShadowPulseAppState {
  return {
    activeSurface: internal.activeSurface,
    activePanel: internal.activePanel,
    selectedItemId: internal.selectedItemId,
    itemCount: internal.items.length,
    storageStatus: internal.storageStatus,
    lastError: internal.lastError,
  };
}

export function ShadowPulseStoreProvider({
  children,
  initialStorageKey,
}: ShadowPulseStoreProviderProps) {
  const [internal, setInternal] = useState<InternalState>(() => {
    const loaded = loadPersistedState(initialStorageKey);
    const errorFromLoad = loaded.errorMessage
      ? {
          message: loaded.errorMessage,
          recoverable: true,
          raisedAt: Date.now(),
        }
      : null;
    return {
      activeSurface: loaded.state.preferences.activeSurface,
      activePanel: loaded.state.preferences.activePanel,
      selectedItemId: null,
      items: loaded.state.items,
      storageStatus: loaded.status,
      lastError: errorFromLoad,
    };
  });

  const storageKeyRef = useRef<string>(initialStorageKey ?? "shadow-pulse-panel.state.v1");
  const itemsRef = useRef<ReadonlyArray<ShadowPulseItem>>(internal.items);
  itemsRef.current = internal.items;

  // Persist preferences + items whenever they change, but skip the very
  // first render so we don't write the freshly loaded state back to disk.
  const isFirstPersistRef = useRef(true);
  useEffect(() => {
    if (isFirstPersistRef.current) {
      isFirstPersistRef.current = false;
      return;
    }
    const result = savePersistedState(
      {
        preferences: {
          activeSurface: internal.activeSurface,
          activePanel: internal.activePanel,
          notify: true,
        },
        items: internal.items,
      },
      storageKeyRef.current,
    );
    if (!result.ok) {
      setInternal((prev) => ({
        ...prev,
        storageStatus: "unavailable",
        lastError: {
          message: result.errorMessage ?? "Persistence failed.",
          recoverable: true,
          raisedAt: Date.now(),
        },
      }));
    }
  }, [
    internal.activeSurface,
    internal.activePanel,
    internal.items,
  ]);

  const setActiveSurface = useCallback((surface: ShadowPulseSurfaceId) => {
    setInternal((prev) => ({ ...prev, activeSurface: surface }));
  }, []);

  const setActivePanel = useCallback((panel: ShadowPulsePanelId) => {
    setInternal((prev) => ({ ...prev, activePanel: panel }));
  }, []);

  const selectItem = useCallback((id: string | null) => {
    setInternal((prev) => ({ ...prev, selectedItemId: id }));
  }, []);

  const toggleItemChecked = useCallback((id: string) => {
    setInternal((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    }));
  }, []);

  const refresh = useCallback(() => {
    setInternal((prev) => ({
      ...prev,
      storageStatus: "ready",
      lastError: null,
    }));
  }, []);

  const clearError = useCallback(() => {
    setInternal((prev) => ({ ...prev, lastError: null }));
  }, []);

  const actions = useMemo<ShadowPulseAppActions>(
    () => ({
      setActiveSurface,
      setActivePanel,
      selectItem,
      toggleItemChecked,
      refresh,
      clearError,
    }),
    [
      setActiveSurface,
      setActivePanel,
      selectItem,
      toggleItemChecked,
      refresh,
      clearError,
    ],
  );

  const api = useMemo<ShadowPulseStoreApi>(
    () => ({
      state: computeState(internal),
      actions,
    }),
    [internal, actions],
  );

  return (
    <ShadowPulseStoreContext.Provider value={api}>
      {children}
    </ShadowPulseStoreContext.Provider>
  );
}

export function useShadowPulseStore(): ShadowPulseStoreApi {
  const ctx = useContext(ShadowPulseStoreContext);
  if (!ctx) {
    throw new Error(
      "useShadowPulseStore must be used within a ShadowPulseStoreProvider.",
    );
  }
  return ctx;
}

export function useShadowPulseState(): ShadowPulseAppState {
  return useShadowPulseStore().state;
}

export function useShadowPulseActions(): ShadowPulseAppActions {
  return useShadowPulseStore().actions;
}
