import { useMemo, useSyncExternalStore } from "react";
import { parseHash } from "../routes";

function subscribe(callback) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

const getHash = () => window.location.hash;

export function useHashRoute() {
  const hash = useSyncExternalStore(subscribe, getHash);
  return useMemo(() => ({ hash, ...parseHash(hash) }), [hash]);
}
