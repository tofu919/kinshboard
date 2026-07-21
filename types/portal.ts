export type ServiceType =
  | "kintone"
  | "garoon"
  | "microsoft365"
  | "googleWorkspace"
  | "internalSystem"
  | "externalWeb"
  | "manual"
  | "other";

export type PortalSettings = {
  portalName: string;
  subtitle: string;
  welcomeMessage: string;
  showHeader: boolean;
  showFavorites: boolean;
  showRecentLinks: boolean;
  initialItemsPerSection: number;
};

export type Section = {
  id: string;
  name: string;
  description: string;
  order: number;
  isPublished: boolean;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  order: number;
  isPublished: boolean;
};

export type AppLink = {
  id: string;
  name: string;
  url: string;
  description: string;
  serviceType: ServiceType;
  sectionId: string;
  categoryId: string;
  tags: string[];
  icon: string;
  order: number;
  isPublished: boolean;
  isRecommended: boolean;
  isNew: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  isPublished: boolean;
  isHighlighted: boolean;
  startDate: string | null;
  endDate: string | null;
};

export type PortalData = {
  settings: PortalSettings;
  sections: Section[];
  categories: Category[];
  links: AppLink[];
  announcements: Announcement[];
};

export type UserPreferences = {
  favoriteLinkIds: string[];
  recentLinkIds: string[];
};

export type PortalExportData = PortalData;
