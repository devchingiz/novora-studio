"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

export function CurrentYear() {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => 2026);
}
