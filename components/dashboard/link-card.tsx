"use client";

import { ExternalLink, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SERVICE_TYPE_CONFIG } from "@/lib/constants/service-types";
import { LinkIcon } from "@/components/common/service-type-icon";
import type { AppLink, Category, Section } from "@/types/portal";
import { cn } from "@/lib/utils";

type LinkCardProps = {
  link: AppLink;
  section?: Section;
  category?: Category;
  isFavorite: boolean;
  onToggleFavorite: (linkId: string) => void;
  onLinkClick: (link: AppLink) => void;
};

export function LinkCard({
  link,
  section,
  category,
  isFavorite,
  onToggleFavorite,
  onLinkClick,
}: LinkCardProps) {
  const serviceConfig = SERVICE_TYPE_CONFIG[link.serviceType];

  const handleClick = () => {
    onLinkClick(link);
    window.open(link.url, "_blank", "noopener,noreferrer");
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(link.id);
  };

  return (
    <article
      className="group relative flex cursor-pointer flex-col rounded-xl border border-sky-100 bg-white p-4 shadow-sm shadow-sky-100/40 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md hover:shadow-sky-100/80"
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${link.name}を開く`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <LinkIcon iconName={link.icon} serviceType={link.serviceType} />
          <div className="min-w-0">
            <h3 className="truncate font-medium text-slate-800 group-hover:text-sky-700">
              {link.name}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-1">
              <Badge
                variant="outline"
                className={cn("text-xs font-normal", serviceConfig.badgeClass)}
              >
                {serviceConfig.label}
              </Badge>
              {link.isRecommended && (
                <Badge
                  variant="secondary"
                  className="border border-sky-200 bg-sky-50 text-xs font-normal text-sky-700"
                >
                  おすすめ
                </Badge>
              )}
              {link.isNew && (
                <Badge
                  variant="secondary"
                  className="border border-blue-200 bg-blue-50 text-xs font-normal text-blue-700"
                >
                  新着
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 text-slate-400 hover:text-sky-600"
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? "お気に入りを解除" : "お気に入りに追加"}
          >
            <Star
              className={cn(
                "h-4 w-4",
                isFavorite
                  ? "fill-sky-500 text-sky-500"
                  : "text-slate-300 group-hover:text-sky-300",
              )}
            />
          </Button>
          <ExternalLink
            className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-sky-500"
            aria-hidden="true"
          />
        </div>
      </div>

      <p className="mb-3 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">
        {link.description}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-1.5 text-xs">
        {category && (
          <span className="rounded-md bg-sky-50 px-2 py-0.5 text-sky-700">
            {category.name}
          </span>
        )}
        {section && (
          <span className="rounded-md border border-sky-100 px-2 py-0.5 text-slate-500">
            {section.name}
          </span>
        )}
        {link.tags.map((tag) => (
          <span key={tag} className="text-slate-400">
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export function LinkCardGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {children}
    </div>
  );
}
