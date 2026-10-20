import { useStore } from "../state/store";

/**
 * Global suppression of the WebView2 browser defaults that make a desktop app
 * feel like a web page: the native right-click menu ("Back", "Reload",
 * "Inspect"…) and the page-reload keys (F5, Ctrl+R, Ctrl+Shift+R, Ctrl+F5),
 * which would tear down the whole window state.
 *
 * Installed once at module load, outside React, in the same style as
 * `horizontalWheel.ts`: window-level capture listeners guarded by a window
 * flag so HMR cannot double-bind them.
 *
 *   - Right-click keeps the native menu only on editable text (inputs,
 *     textareas, contenteditable) where cut/copy/paste is useful; everywhere
 *     else it is blocked. Components with their own context menus already
 *     call `preventDefault` in their React handlers, which run before this
 *     listener, so they are unaffected.
 *   - F5 refreshes the active rows tab (same as its toolbar Refresh button)
 *     when one is open and not already loading; otherwise it does nothing.
 *     This works in the main window and in torn-off tab windows, which share
 *     the same store shape. Windows without tabs (Help, Monitor, Admin)
 *     simply swallow the key.
 */
function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA";
}

function onContextMenu(e: MouseEvent) {
  if (isEditable(e.target)) return;
  e.preventDefault();
}

function isReloadKey(e: KeyboardEvent): boolean {
  if (e.key === "F5") return true;
  return (e.ctrlKey || e.metaKey) && (e.key === "r" || e.key === "R");
}

function onKeyDown(e: KeyboardEvent) {
  if (!isReloadKey(e)) return;
  e.preventDefault();
  if (e.key !== "F5" || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  const { tabs, activeTabId, refreshTab } = useStore.getState();
  const tab = tabs.find((t) => t.id === activeTabId);
  if (!tab || tab.kind !== "rows" || tab.loading) return;
  refreshTab(tab.id).catch(() => {});
}

const INSTALL_FLAG = "__dbsageBrowserDefaultsInstalled";

/** Install once for the life of the page; guarded against HMR re-evaluation. */
export function installBrowserDefaults(): void {
  const w = window as unknown as Record<string, boolean | undefined>;
  if (w[INSTALL_FLAG]) return;
  w[INSTALL_FLAG] = true;
  window.addEventListener("contextmenu", onContextMenu);
  window.addEventListener("keydown", onKeyDown, { capture: true });
}

installBrowserDefaults();
