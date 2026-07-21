"use client";

import { useMemo, useState } from "react";
import { Clock, Star } from "lucide-react";
import { AnnouncementsArea } from "@/components/dashboard/announcements-area";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { LinkCard, LinkCardGrid } from "@/components/dashboard/link-card";
import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePortalData } from "@/hooks/use-portal-data";
import { useUserPreferences } from "@/hooks/use-user-preferences";
import { isAnnouncementVisible } from "@/lib/utils/date";
import { SERVICE_TYPE_OPTIONS } from "@/lib/constants/service-types";
import { SECTION_HEADING_CLASS } from "@/lib/constants/design";
import { cn } from "@/lib/utils";
import type { AppLink } from "@/types/portal";

export function DashboardView() {
  const { data, isLoading } = usePortalData();
  const { preferences, toggleFavorite, addRecentLink, isFavorite } =
    useUserPreferences();

  const [searchQuery, setSearchQuery] = useState("");
  const [filterServiceType, setFilterServiceType] = useState<string>("all");
  const [filterSectionId, setFilterSectionId] = useState<string>("all");
  const [filterCategoryId, setFilterCategoryId] = useState<string>("all");
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(),
  );

  const publishedLinks = useMemo(() => {
    if (!data) return [];
    return data.links.filter((l) => l.isPublished);
  }, [data]);

  const filteredLinks = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return publishedLinks.filter((link) => {
      const section = data?.sections.find((s) => s.id === link.sectionId);
      const category = data?.categories.find((c) => c.id === link.categoryId);

      if (filterServiceType !== "all" && link.serviceType !== filterServiceType) {
        return false;
      }
      if (filterSectionId !== "all" && link.sectionId !== filterSectionId) {
        return false;
      }
      if (filterCategoryId !== "all" && link.categoryId !== filterCategoryId) {
        return false;
      }

      if (!query) return true;

      const searchable = [
        link.name,
        link.description,
        ...link.tags,
        category?.name ?? "",
        section?.name ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [
    publishedLinks,
    searchQuery,
    filterServiceType,
    filterSectionId,
    filterCategoryId,
    data,
  ]);

  const visibleAnnouncements = useMemo(() => {
    if (!data) return [];
    return data.announcements.filter(
      (a) =>
        a.isPublished &&
        isAnnouncementVisible(a.startDate, a.endDate),
    );
  }, [data]);

  const favoriteLinks = useMemo(() => {
    if (!data || !preferences || !data.settings.showFavorites) return [];
    return preferences.favoriteLinkIds
      .map((id) => publishedLinks.find((l) => l.id === id))
      .filter((l): l is AppLink => !!l);
  }, [data, preferences, publishedLinks]);

  const recentLinks = useMemo(() => {
    if (!data || !preferences || !data.settings.showRecentLinks) return [];
    return preferences.recentLinkIds
      .map((id) => publishedLinks.find((l) => l.id === id))
      .filter((l): l is AppLink => !!l);
  }, [data, preferences, publishedLinks]);

  const publishedSections = useMemo(() => {
    if (!data) return [];
    return data.sections
      .filter((s) => s.isPublished)
      .sort((a, b) => a.order - b.order);
  }, [data]);

  const publishedCategories = useMemo(() => {
    if (!data) return [];
    return data.categories
      .filter((c) => c.isPublished)
      .sort((a, b) => a.order - b.order);
  }, [data]);

  const isFiltering =
    searchQuery.trim() !== "" ||
    filterServiceType !== "all" ||
    filterSectionId !== "all" ||
    filterCategoryId !== "all";

  const handleLinkClick = (link: AppLink) => {
    addRecentLink(link.id);
  };

  const renderLinkCards = (links: AppLink[]) => (
    <LinkCardGrid>
      {links.map((link) => {
        const section = data?.sections.find((s) => s.id === link.sectionId);
        const category = data?.categories.find(
          (c) => c.id === link.categoryId,
        );
        return (
          <LinkCard
            key={link.id}
            link={link}
            section={section}
            category={category}
            isFavorite={isFavorite(link.id)}
            onToggleFavorite={toggleFavorite}
            onLinkClick={handleLinkClick}
          />
        );
      })}
    </LinkCardGrid>
  );

  if (isLoading || !data) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-[#f5f9fc]">
      <DashboardHeader
        settings={data.settings}
        linkCount={publishedLinks.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <AnnouncementsArea announcements={visibleAnnouncements} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {data.settings.welcomeMessage && !isFiltering && (
          <p className="mb-6 text-sm leading-relaxed text-slate-500">
            {data.settings.welcomeMessage}
          </p>
        )}

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          <Select
            value={filterServiceType}
            onValueChange={(v) => v && setFilterServiceType(v)}
          >
            <SelectTrigger className="w-[180px] border-sky-100 bg-white" aria-label="サービス種別で絞り込み">
              <SelectValue placeholder="サービス種別" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">すべての種別</SelectItem>
              {SERVICE_TYPE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filterSectionId}
            onValueChange={(v) => v && setFilterSectionId(v)}
          >
            <SelectTrigger className="w-[180px] border-sky-100 bg-white" aria-label="セクションで絞り込み">
              <SelectValue placeholder="セクション" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">すべてのセクション</SelectItem>
              {publishedSections.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filterCategoryId}
            onValueChange={(v) => v && setFilterCategoryId(v)}
          >
            <SelectTrigger className="w-[180px] border-sky-100 bg-white" aria-label="カテゴリで絞り込み">
              <SelectValue placeholder="カテゴリ" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">すべてのカテゴリ</SelectItem>
              {publishedCategories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Favorites */}
        {favoriteLinks.length > 0 && !isFiltering && (
          <section className="mb-8" aria-label="お気に入り">
            <h2 className={cn("mb-4 flex items-center gap-2", SECTION_HEADING_CLASS)}>
              <Star className="h-4 w-4 fill-sky-500 text-sky-500" />
              お気に入り
            </h2>
            {renderLinkCards(favoriteLinks)}
          </section>
        )}

        {/* Recent */}
        {recentLinks.length > 0 && !isFiltering && (
          <section className="mb-8" aria-label="最近使用したリンク">
            <h2 className={cn("mb-4 flex items-center gap-2", SECTION_HEADING_CLASS)}>
              <Clock className="h-4 w-4 text-sky-400" />
              最近使用したリンク
            </h2>
            {renderLinkCards(recentLinks)}
          </section>
        )}

        {/* Search results or sections */}
        {isFiltering ? (
          <section aria-label="検索結果">
            <h2 className={cn("mb-4", SECTION_HEADING_CLASS)}>
              検索結果（{filteredLinks.length}件）
            </h2>
            {filteredLinks.length > 0 ? (
              renderLinkCards(filteredLinks)
            ) : (
              <EmptyState
                title="該当するリンクが見つかりません"
                description="検索キーワードや絞り込み条件を変更してお試しください"
              />
            )}
          </section>
        ) : (
          publishedSections.map((section) => {
            const sectionLinks = publishedLinks
              .filter((l) => l.sectionId === section.id)
              .sort((a, b) => a.order - b.order);

            if (sectionLinks.length === 0) return null;

            const isExpanded = expandedSections.has(section.id);
            const initialCount = data.settings.initialItemsPerSection;
            const displayLinks = isExpanded
              ? sectionLinks
              : sectionLinks.slice(0, initialCount);
            const hasMore = sectionLinks.length > initialCount;

            return (
              <section key={section.id} className="mb-10" aria-label={section.name}>
                <div className="mb-5">
                  <h2 className={SECTION_HEADING_CLASS}>{section.name}</h2>
                  {section.description && (
                    <p className="mt-2 pl-3.5 text-sm text-slate-500">
                      {section.description}
                    </p>
                  )}
                </div>

                {publishedCategories.map((category) => {
                  const categoryLinks = displayLinks.filter(
                    (l) => l.categoryId === category.id,
                  );
                  if (categoryLinks.length === 0) return null;

                  return (
                    <div key={category.id} className="mb-6">
                      <h3 className="mb-3 text-xs font-medium tracking-wide text-sky-600/70 uppercase">
                        {category.name}
                      </h3>
                      {renderLinkCards(categoryLinks)}
                    </div>
                  );
                })}

                {hasMore && (
                  <div className="mt-4 text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setExpandedSections((prev) => {
                          const next = new Set(prev);
                          if (next.has(section.id)) {
                            next.delete(section.id);
                          } else {
                            next.add(section.id);
                          }
                          return next;
                        });
                      }}
                      aria-label={
                        isExpanded
                          ? `${section.name}の表示を折りたたむ`
                          : `${section.name}のリンクをもっと表示`
                      }
                    >
                      {isExpanded
                        ? "折りたたむ"
                        : `もっと表示（残り${sectionLinks.length - initialCount}件）`}
                    </Button>
                  </div>
                )}
              </section>
            );
          })
        )}
      </main>
    </div>
  );
}
