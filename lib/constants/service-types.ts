import {
  BookOpen,
  Briefcase,
  Building2,
  Globe,
  Grid3X3,
  Monitor,
  type LucideIcon,
} from "lucide-react";
import type { ServiceType } from "@/types/portal";

export type ServiceTypeConfig = {
  label: string;
  badgeClass: string;
  iconType: "letter" | "lucide";
  letter?: string;
  lucideIcon?: LucideIcon;
};

export const SERVICE_TYPE_CONFIG: Record<ServiceType, ServiceTypeConfig> = {
  kintone: {
    label: "kintone",
    badgeClass: "border-sky-200 bg-sky-50 text-sky-700",
    iconType: "letter",
    letter: "K",
  },
  garoon: {
    label: "Garoon",
    badgeClass: "border-blue-200 bg-blue-50 text-blue-700",
    iconType: "letter",
    letter: "G",
  },
  microsoft365: {
    label: "Microsoft 365",
    badgeClass: "border-indigo-100 bg-indigo-50/80 text-indigo-700",
    iconType: "lucide",
    lucideIcon: Building2,
  },
  googleWorkspace: {
    label: "Google Workspace",
    badgeClass: "border-cyan-100 bg-cyan-50/80 text-cyan-700",
    iconType: "lucide",
    lucideIcon: Grid3X3,
  },
  internalSystem: {
    label: "社内システム",
    badgeClass: "border-slate-200 bg-slate-50 text-slate-600",
    iconType: "lucide",
    lucideIcon: Monitor,
  },
  externalWeb: {
    label: "外部Webサービス",
    badgeClass: "border-teal-100 bg-teal-50/80 text-teal-700",
    iconType: "lucide",
    lucideIcon: Globe,
  },
  manual: {
    label: "マニュアル・FAQ",
    badgeClass: "border-sky-100 bg-sky-50/80 text-sky-700",
    iconType: "lucide",
    lucideIcon: BookOpen,
  },
  other: {
    label: "その他",
    badgeClass: "border-slate-200 bg-slate-50 text-slate-500",
    iconType: "lucide",
    lucideIcon: Briefcase,
  },
};

export const SERVICE_TYPE_OPTIONS = Object.entries(SERVICE_TYPE_CONFIG).map(
  ([value, config]) => ({
    value: value as ServiceType,
    label: config.label,
  }),
);
