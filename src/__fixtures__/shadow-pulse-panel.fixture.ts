// Fixture data used to bootstrap the Shadow Pulse Panel state when no
// persisted preferences exist (or persisted data is corrupted).

import type {
  ShadowPulseItem,
  ShadowPulsePersistedState,
  ShadowPulsePreferences,
} from "../features/shadow-pulse-panel/shadow-pulse-panel.types";

const FIXTURE_NOW = 1_700_000_000_000;

export const FIXTURE_PREFERENCES: ShadowPulsePreferences = {
  activeSurface: "SURF_STATUS_UTILITY",
  activePanel: "status",
  notify: true,
};

export const FIXTURE_ITEMS: ReadonlyArray<ShadowPulseItem> = [
  {
    id: "pulse-shadow-alpha",
    kind: "pulse",
    label: "Shadow Alpha Pulse",
    checked: true,
    createdAt: FIXTURE_NOW - 60_000,
  },
  {
    id: "alert-shadow-beta",
    kind: "alert",
    label: "Shadow Beta Alert",
    checked: false,
    createdAt: FIXTURE_NOW - 30_000,
  },
  {
    id: "info-shadow-gamma",
    kind: "info",
    label: "Shadow Gamma Notice",
    checked: true,
    createdAt: FIXTURE_NOW - 10_000,
  },
];

export const FIXTURE_PERSISTED_STATE: ShadowPulsePersistedState = {
  preferences: FIXTURE_PREFERENCES,
  items: FIXTURE_ITEMS,
};

export const FIXTURE_STORAGE_KEY = "shadow-pulse-panel.state.v1";
