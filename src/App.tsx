import { useEffect } from "react";
import { StatusUtilityShadowPulsePanel } from "./screens";
import { ShadowPulseStoreProvider, useShadowPulseStore } from "./features/shadow-pulse-panel/shadow-pulse-panel.store";
import { attachStoreToBridge, installShadowPulseTestBridge } from "./test/bridge";
import type { ShadowPulseStoreApi } from "./features/shadow-pulse-panel/shadow-pulse-panel.types";

function AppShell() {
  const store = useShadowPulseStore();
  const { state, actions } = store;

  useEffect(() => {
    // Expose the live store on window.app so integration tests and
    // Playwright probes can inspect active surface, counts, storage status,
    // last error, and active panel.
    installShadowPulseTestBridge();
    attachStoreToBridge(store satisfies ShadowPulseStoreApi);
  }, [store]);

  // The generated screen declares ActionId = never at the type level so the
  // Refresh action is wired through a typed object map keyed by the action ID
  // declared in src/screens/SCREEN_INDEX.json.
  const screenActions = {
    "refresh-1": actions.refresh,
  } as unknown as Parameters<typeof StatusUtilityShadowPulsePanel>[0]["actions"];

  return (
    <div
      data-setfarm-root="shadow-pulse-panel"
      data-testid="setfarm-app-root"
      data-storage-status={state.storageStatus}
      data-active-panel={state.activePanel}
      data-item-count={state.itemCount}
      data-selected-item-id={state.selectedItemId ?? ""}
      className="spp-app-shell"
    >
      {state.lastError ? (
        <div
          role="status"
          data-testid="setfarm-storage-notice"
          className="spp-app-shell__notice"
        >
          <span>{state.lastError.message}</span>
          {state.lastError.recoverable ? (
            <button
              type="button"
              className="ml-unit underline"
              onClick={actions.clearError}
              data-testid="setfarm-storage-notice-dismiss"
            >
              Dismiss
            </button>
          ) : null}
        </div>
      ) : null}
      <main className="spp-app-shell__main">
        <StatusUtilityShadowPulsePanel actions={screenActions} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ShadowPulseStoreProvider>
      <AppShell />
    </ShadowPulseStoreProvider>
  );
}
