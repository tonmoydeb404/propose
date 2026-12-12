"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

// browser-only values without a setState-in-effect or a hydration mismatch
export const useOrigin = () =>
  useSyncExternalStore(
    noop,
    () => window.location.origin,
    () => "",
  );

// the phone's own share sheet — every app they have, not just the ones we hardcode
export const useCanShare = () =>
  useSyncExternalStore(
    noop,
    () => typeof navigator.share === "function",
    () => false,
  );

// web share level 2: sharing files, e.g. handing over the QR image straight to a chat
export const useCanShareFiles = () =>
  useSyncExternalStore(
    noop,
    () => typeof navigator.canShare === "function",
    () => false,
  );
