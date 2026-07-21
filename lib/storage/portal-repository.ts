import { INITIAL_PORTAL_DATA } from "@/data/initial-data";
import type { PortalData, PortalExportData } from "@/types/portal";
import type { PortalRepository } from "./types";
import {
  getPortalSnapshot,
  isPortalInitialized,
  notifyPortal,
  setPortalSnapshot,
} from "./store";

const STORAGE_KEY = "portal-data-v1";

function isValidPortalData(data: unknown): data is PortalData {
  if (!data || typeof data !== "object") return false;
  const d = data as PortalData;
  return (
    !!d.settings &&
    Array.isArray(d.sections) &&
    Array.isArray(d.categories) &&
    Array.isArray(d.links) &&
    Array.isArray(d.announcements)
  );
}

function readFromStorage(): PortalData {
  if (typeof window === "undefined") {
    return INITIAL_PORTAL_DATA;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PORTAL_DATA));
      return INITIAL_PORTAL_DATA;
    }
    const parsed = JSON.parse(stored) as unknown;
    if (!isValidPortalData(parsed)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PORTAL_DATA));
      return INITIAL_PORTAL_DATA;
    }
    return parsed;
  } catch {
    return INITIAL_PORTAL_DATA;
  }
}

function ensurePortalSnapshot(): PortalData {
  if (!isPortalInitialized()) {
    setPortalSnapshot(readFromStorage());
  }
  return getPortalSnapshot();
}

export class LocalStoragePortalRepository implements PortalRepository {
  getPortalData(): PortalData {
    return ensurePortalSnapshot();
  }

  savePortalData(data: PortalData): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setPortalSnapshot(data);
    notifyPortal();
  }

  resetToInitial(): PortalData {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PORTAL_DATA));
      setPortalSnapshot(INITIAL_PORTAL_DATA);
      notifyPortal();
    }
    return INITIAL_PORTAL_DATA;
  }

  exportData(): PortalExportData {
    return this.getPortalData();
  }

  importData(data: PortalExportData): void {
    if (!isValidPortalData(data)) {
      throw new Error("インポートデータの形式が正しくありません");
    }
    this.savePortalData(data);
  }
}

export const portalRepository = new LocalStoragePortalRepository();
