import { createElement } from "react";
import {
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckSquare,
  FileCheck,
  FileText,
  FolderOpen,
  Globe,
  Grid3X3,
  Headphones,
  HelpCircle,
  MessageSquare,
  Monitor,
  MoreHorizontal,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { SERVICE_TYPE_CONFIG } from "@/lib/constants/service-types";
import type { ServiceType } from "@/types/portal";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Users,
  Briefcase,
  FileText,
  FileCheck,
  Wallet,
  HelpCircle,
  Calendar,
  Building2,
  BookOpen,
  Headphones,
  FolderOpen,
  MessageSquare,
  CheckSquare,
  MoreHorizontal,
  Globe,
  Grid3X3,
  Monitor,
};

export function getLucideIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Globe;
}

export function ServiceTypeIcon({
  serviceType,
  className = "h-5 w-5",
}: {
  serviceType: ServiceType;
  className?: string;
}) {
  const config = SERVICE_TYPE_CONFIG[serviceType];

  if (config.iconType === "letter" && config.letter) {
    return (
      <span
        className={cn(
          "flex items-center justify-center rounded-md bg-gradient-to-br from-sky-400 to-blue-600 text-xs font-semibold text-white",
          className,
        )}
        style={{ width: "1.75rem", height: "1.75rem" }}
      >
        {config.letter}
      </span>
    );
  }

  const Icon = config.lucideIcon ?? Globe;
  return <Icon className={className} />;
}

export function LinkIcon({
  iconName,
  serviceType,
  className = "h-5 w-5",
}: {
  iconName: string;
  serviceType: ServiceType;
  className?: string;
}) {
  const Icon = getLucideIcon(iconName);
  const config = SERVICE_TYPE_CONFIG[serviceType];

  if (config.iconType === "letter") {
    return (
      <span
        className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-semibold text-white shadow-sm shadow-sky-200/50"
        aria-hidden="true"
      >
        {config.letter}
      </span>
    );
  }

  return (
    <span
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-600"
      aria-hidden="true"
    >
      {createElement(Icon, { className })}
    </span>
  );
}
