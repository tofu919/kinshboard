import { INITIAL_PORTAL_DATA } from "@/data/initial-data";
import type { PortalData, UserPreferences } from "@/types/portal";

let portalListeners: Array<() => void> = [];
let preferencesListeners: Array<() => void> = [];

let portalSnapshot: PortalData = INITIAL_PORTAL_DATA;
let preferencesSnapshot: UserPreferences = {
  favoriteLinkIds: [],
  recentLinkIds: [],
};

let portalInitialized = false;
let preferencesInitialized = false;

export function getPortalSnapshot(): PortalData {
  return portalSnapshot;
}

export function setPortalSnapshot(data: PortalData): void {
  portalSnapshot = data;
  portalInitialized = true;
}

export function isPortalInitialized(): boolean {
  return portalInitialized;
}

export function getPreferencesSnapshot(): UserPreferences {
  return preferencesSnapshot;
}

export function setPreferencesSnapshot(data: UserPreferences): void {
  preferencesSnapshot = data;
  preferencesInitialized = true;
}

export function isPreferencesInitialized(): boolean {
  return preferencesInitialized;
}

export function subscribePortal(listener: () => void) {
  portalListeners.push(listener);
  return () => {
    portalListeners = portalListeners.filter((l) => l !== listener);
  };
}

export function notifyPortal() {
  portalListeners.forEach((l) => l());
}

export function subscribePreferences(listener: () => void) {
  preferencesListeners.push(listener);
  return () => {
    preferencesListeners = preferencesListeners.filter((l) => l !== listener);
  };
}

export function notifyPreferences() {
  preferencesListeners.forEach((l) => l());
}
