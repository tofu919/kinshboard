import type { UserPreferences } from "@/types/portal";
import type { UserPreferencesRepository } from "./types";
import {
  getPreferencesSnapshot,
  isPreferencesInitialized,
  notifyPreferences,
  setPreferencesSnapshot,
} from "./store";

const STORAGE_KEY = "portal-user-preferences-v1";
const MAX_RECENT_LINKS = 6;

const DEFAULT_PREFERENCES: UserPreferences = {
  favoriteLinkIds: [],
  recentLinkIds: [],
};

function isValidPreferences(data: unknown): data is UserPreferences {
  if (!data || typeof data !== "object") return false;
  const d = data as UserPreferences;
  return (
    Array.isArray(d.favoriteLinkIds) &&
    Array.isArray(d.recentLinkIds)
  );
}

function readFromStorage(): UserPreferences {
  if (typeof window === "undefined") {
    return DEFAULT_PREFERENCES;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(stored) as unknown;
    if (!isValidPreferences(parsed)) return DEFAULT_PREFERENCES;
    return parsed;
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function ensurePreferencesSnapshot(): UserPreferences {
  if (!isPreferencesInitialized()) {
    setPreferencesSnapshot(readFromStorage());
  }
  return getPreferencesSnapshot();
}

export class LocalStorageUserPreferencesRepository
  implements UserPreferencesRepository
{
  getPreferences(): UserPreferences {
    return ensurePreferencesSnapshot();
  }

  savePreferences(preferences: UserPreferences): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    setPreferencesSnapshot(preferences);
    notifyPreferences();
  }

  toggleFavorite(linkId: string): UserPreferences {
    const current = this.getPreferences();
    const isFavorite = current.favoriteLinkIds.includes(linkId);
    const favoriteLinkIds = isFavorite
      ? current.favoriteLinkIds.filter((id) => id !== linkId)
      : [...current.favoriteLinkIds, linkId];

    const updated = { ...current, favoriteLinkIds };
    this.savePreferences(updated);
    return updated;
  }

  addRecentLink(linkId: string): UserPreferences {
    const current = this.getPreferences();
    const filtered = current.recentLinkIds.filter((id) => id !== linkId);
    const recentLinkIds = [linkId, ...filtered].slice(0, MAX_RECENT_LINKS);
    const updated = { ...current, recentLinkIds };
    this.savePreferences(updated);
    return updated;
  }
}

export const userPreferencesRepository =
  new LocalStorageUserPreferencesRepository();
