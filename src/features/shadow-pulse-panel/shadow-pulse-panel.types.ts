// Type definitions for the Shadow Pulse Panel feature.
// App shell, navigation, persistence, and item-count state types.

export type ShadowPulseSurfaceId = "SURF_STATUS_UTILITY";

export type ShadowPulsePanelId = "status" | "history" | "settings";

export type ShadowPulseItemKind = "pulse" | "alert" | "info";

export interface ShadowPulseItem {
  readonly id: string;
  readonly kind: ShadowPulseItemKind;
  readonly label: string;
  readonly checked: boolean;
  readonly createdAt: number;
}

export type ShadowPulseStorageStatus =
  | "idle"
  | "loading"
  | "ready"
  | "corrupted"
  | "unavailable";

export interface ShadowPulseErrorState {
  readonly message: string;
  readonly recoverable: boolean;
  readonly raisedAt: number;
}

export interface ShadowPulsePreferences {
  readonly activeSurface: ShadowPulseSurfaceId;
  readonly activePanel: ShadowPulsePanelId;
  readonly notify: boolean;
}

export interface ShadowPulsePersistedState {
  readonly preferences: ShadowPulsePreferences;
  readonly items: ReadonlyArray<ShadowPulseItem>;
}

export interface ShadowPulseAppState {
  readonly activeSurface: ShadowPulseSurfaceId;
  readonly activePanel: ShadowPulsePanelId;
  readonly selectedItemId: string | null;
  readonly itemCount: number;
  readonly storageStatus: ShadowPulseStorageStatus;
  readonly lastError: ShadowPulseErrorState | null;
}

export interface ShadowPulseAppActions {
  readonly setActiveSurface: (surface: ShadowPulseSurfaceId) => void;
  readonly setActivePanel: (panel: ShadowPulsePanelId) => void;
  readonly selectItem: (id: string | null) => void;
  readonly toggleItemChecked: (id: string) => void;
  readonly refresh: () => void;
  readonly clearError: () => void;
}

export interface ShadowPulseStoreApi {
  readonly state: ShadowPulseAppState;
  readonly actions: ShadowPulseAppActions;
}
