import { EventEmitter } from "events";

const GLOBAL_KEY = "__preciMacLiveUpdatesEmitter";

function getEmitter() {
  if (!globalThis[GLOBAL_KEY]) {
    const emitter = new EventEmitter();
    emitter.setMaxListeners(0); // Allow unlimited concurrent SSE listeners
    globalThis[GLOBAL_KEY] = emitter;
  }
  return globalThis[GLOBAL_KEY];
}

export function subscribeLiveUpdates(listener) {
  const emitter = getEmitter();
  emitter.on("update", listener);
  return () => emitter.off("update", listener);
}

/**
 * Notify all connected SSE clients that content has changed.
 * Call this ONLY AFTER a successful DB write (POST/PUT/DELETE).
 */
export function notifyContentUpdated(scope = "all") {
  const emitter = getEmitter();
  emitter.emit("update", {
    scope,
    timestamp: Date.now(),
  });
}

