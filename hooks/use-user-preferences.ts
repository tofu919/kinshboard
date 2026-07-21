"use client";

import { useCallback, useSyncExternalStore } from "react";
import { userPreferencesRepository } from "@/lib/storage";
import {
  getPreferencesSnapshot,
  subscribePreferences,
} from "@/lib/storage/store";
import type { UserPreferences } from "@/types/portal";

const DEFAULT_PREFERENCES: UserPreferences = {
  favoriteLinkIds: [],
  recentLinkIds: [],
};

function getServerSnapshot(): UserPreferences {
  return DEFAULT_PREFERENCES;
}

function getClientSnapshot(): UserPreferences {
  userPreferencesRepository.getPreferences();
  return getPreferencesSnapshot();
}

export function useUserPreferences() {
  const preferences = useSyncExternalStore(
    subscribePreferences,
    getClientSnapshot,
    getServerSnapshot,
  );

  const toggleFavorite = useCallback((linkId: string) => {
    return userPreferencesRepository.toggleFavorite(linkId);
  }, []);

  const addRecentLink = useCallback((linkId: string) => {
    return userPreferencesRepository.addRecentLink(linkId);
  }, []);

  const isFavorite = useCallback(
    (linkId: string) => {
      return preferences.favoriteLinkIds.includes(linkId);
    },
    [preferences],
  );

  const loadPreferences = useCallback(() => {
    return userPreferencesRepository.getPreferences();
  }, []);

  return {
    preferences,
    isLoading: false,
    toggleFavorite,
    addRecentLink,
    isFavorite,
    loadPreferences,
  };
}
