"use client";

import { useCallback, useSyncExternalStore } from "react";
import { INITIAL_PORTAL_DATA } from "@/data/initial-data";
import { portalRepository } from "@/lib/storage";
import {
  getPortalSnapshot,
  subscribePortal,
} from "@/lib/storage/store";
import type { PortalData } from "@/types/portal";

function getServerSnapshot(): PortalData {
  return INITIAL_PORTAL_DATA;
}

function getClientSnapshot(): PortalData {
  portalRepository.getPortalData();
  return getPortalSnapshot();
}

export function usePortalData() {
  const data = useSyncExternalStore(
    subscribePortal,
    getClientSnapshot,
    getServerSnapshot,
  );

  const saveData = useCallback((newData: PortalData) => {
    portalRepository.savePortalData(newData);
  }, []);

  const resetData = useCallback(() => {
    return portalRepository.resetToInitial();
  }, []);

  const importData = useCallback((imported: PortalData) => {
    portalRepository.importData(imported);
  }, []);

  const exportData = useCallback(() => {
    return portalRepository.exportData();
  }, []);

  const loadData = useCallback(() => {
    return portalRepository.getPortalData();
  }, []);

  return {
    data,
    isLoading: false,
    loadData,
    saveData,
    resetData,
    importData,
    exportData,
  };
}
