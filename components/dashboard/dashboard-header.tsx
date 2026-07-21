"use client";

import Link from "next/link";
import { LayoutGrid, Search, Settings } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { PortalSettings } from "@/types/portal";

type DashboardHeaderProps = {
  settings: PortalSettings;
  linkCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
};

export function DashboardHeader({
  settings,
  linkCount,
  searchQuery,
  onSearchChange,
}: DashboardHeaderProps) {
  if (!settings.showHeader) return null;

  return (
    <header className="sticky top-0 z-10 border-b border-sky-100 bg-gradient-to-b from-sky-50 to-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-start gap-4">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-sm shadow-sky-200/60"
              aria-hidden="true"
            >
              <LayoutGrid className="h-5 w-5 text-white" strokeWidth={1.75} />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
                {settings.portalName}
              </h1>
              <p className="mt-1 text-sm text-slate-500">{settings.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-md border border-sky-100 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700">
              {linkCount}件
            </span>
            <Link
              href="/admin"
              aria-label="設定画面へ"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "border-sky-200 bg-white text-sky-700 hover:bg-sky-50 hover:text-sky-800",
              )}
            >
              <Settings className="mr-1.5 h-4 w-4" />
              設定
            </Link>
          </div>
        </div>

        <div className="relative mt-5 max-w-2xl">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-sky-400"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="アプリ名、説明、タグで検索..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="border-sky-100 bg-white pl-9 text-slate-800 placeholder:text-slate-400 focus-visible:border-sky-300 focus-visible:ring-sky-200/70"
            aria-label="リンクを検索"
          />
        </div>
      </div>
    </header>
  );
}
