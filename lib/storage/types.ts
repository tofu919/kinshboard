import type { PortalData, PortalExportData, UserPreferences } from "@/types/portal";

export interface PortalRepository {
  getPortalData(): PortalData;
  savePortalData(data: PortalData): void;
  resetToInitial(): PortalData;
  exportData(): PortalExportData;
  importData(data: PortalExportData): void;
}

export interface UserPreferencesRepository {
  getPreferences(): UserPreferences;
  savePreferences(preferences: UserPreferences): void;
  toggleFavorite(linkId: string): UserPreferences;
  addRecentLink(linkId: string): UserPreferences;
}
