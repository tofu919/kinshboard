"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  Database,
  FolderTree,
  LayoutGrid,
  Link2,
  Menu,
  Settings,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const MENU_ITEMS = [
  { id: "settings", label: "基本設定", icon: Settings },
  { id: "links", label: "リンク管理", icon: Link2 },
  { id: "sections", label: "セクション管理", icon: LayoutGrid },
  { id: "categories", label: "カテゴリ管理", icon: FolderTree },
  { id: "announcements", label: "お知らせ管理", icon: Bell },
  { id: "data", label: "データ管理", icon: Database },
] as const;

export type AdminTab = (typeof MENU_ITEMS)[number]["id"];

type AdminSidebarProps = {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
};

function SidebarContent({ activeTab, onTabChange }: AdminSidebarProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-lg font-bold text-gray-800">管理画面</h2>
        <p className="text-xs text-gray-500">ポータル設定</p>
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="管理メニュー">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sky-50 text-sky-800"
                  : "text-slate-600 hover:bg-sky-50/60",
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-gray-200 p-3">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          ダッシュボードへ戻る
        </Link>
      </div>
    </div>
  );
}

export function AdminSidebar({ activeTab, onTabChange }: AdminSidebarProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white lg:block">
        <SidebarContent activeTab={activeTab} onTabChange={onTabChange} />
      </aside>

      {/* Mobile header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
        <h2 className="font-bold text-gray-800">管理画面</h2>
        <Sheet>
          <SheetTrigger
            className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
            aria-label="メニューを開く"
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContent activeTab={activeTab} onTabChange={onTabChange} />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

export function AdminHeader() {
  return (
    <header className="hidden border-b border-sky-100 bg-gradient-to-r from-sky-50 to-white px-6 py-4 lg:block">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-800">
            業務アプリポータル 管理
          </h1>
          <p className="text-sm text-slate-500">
            設定・リンク・お知らせの管理
          </p>
        </div>
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "border-sky-200 text-sky-700 hover:bg-sky-50",
          )}
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          表示画面へ
        </Link>
      </div>
    </header>
  );
}
