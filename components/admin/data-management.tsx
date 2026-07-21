"use client";

import { useRef } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import type { PortalData, PortalExportData } from "@/types/portal";

type DataManagementProps = {
  data: PortalData;
  onSave: (data: PortalData) => void;
  onReset: () => void;
  onImport: (data: PortalExportData) => void;
  onExport: () => PortalExportData;
};

export function DataManagement({
  data,
  onReset,
  onImport,
  onExport,
}: DataManagementProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const exportData = onExport();
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portal-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("データをエクスポートしました");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string) as unknown;
        if (
          !parsed ||
          typeof parsed !== "object" ||
          !("settings" in parsed) ||
          !("links" in parsed)
        ) {
          throw new Error("形式が不正です");
        }
        onImport(parsed as PortalExportData);
        toast.success("データをインポートしました");
      } catch {
        toast.error(
          "インポートに失敗しました。JSONファイルの形式を確認してください。",
        );
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    onReset();
    toast.success("初期データに戻しました");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">データ管理</h2>
        <p className="text-sm text-gray-500">
          データのエクスポート・インポート・リセット
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <Download className="mb-3 h-8 w-8 text-sky-500" />
          <h3 className="font-semibold text-gray-800">JSONエクスポート</h3>
          <p className="mt-1 mb-4 text-sm text-gray-500">
            現在の設定をJSONファイルとしてダウンロードします
          </p>
          <Button onClick={handleExport} variant="outline" className="w-full">
            エクスポート
          </Button>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <Upload className="mb-3 h-8 w-8 text-sky-500" />
          <h3 className="font-semibold text-gray-800">JSONインポート</h3>
          <p className="mt-1 mb-4 text-sm text-gray-500">
            エクスポートしたJSONファイルから設定を復元します
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={handleImport}
            aria-label="JSONファイルを選択"
          />
          <AlertDialog>
            <AlertDialogTrigger
              className={cn(buttonVariants({ variant: "outline" }), "w-full")}
            >
              インポート
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>データをインポートしますか？</AlertDialogTitle>
                <AlertDialogDescription>
                  現在の設定が上書きされます。続行する場合はファイルを選択してください。
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>キャンセル</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => fileInputRef.current?.click()}
                >
                  ファイルを選択
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-6">
          <RotateCcw className="mb-3 h-8 w-8 text-red-500" />
          <h3 className="font-semibold text-gray-800">初期データに戻す</h3>
          <p className="mt-1 mb-4 text-sm text-gray-500">
            すべての設定を初期状態にリセットします
          </p>
          <AlertDialog>
            <AlertDialogTrigger
              className={cn(buttonVariants({ variant: "destructive" }), "w-full")}
            >
              リセット
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  本当に初期データに戻しますか？
                </AlertDialogTitle>
                <AlertDialogDescription>
                  この操作は取り消せません。すべてのリンク、セクション、カテゴリ、お知らせ、設定が初期状態に戻ります。
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>キャンセル</AlertDialogCancel>
                <AlertDialogAction onClick={handleReset}>
                  初期データに戻す
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
        <p>現在のデータ件数:</p>
        <ul className="mt-2 space-y-1">
          <li>リンク: {data.links.length}件</li>
          <li>セクション: {data.sections.length}件</li>
          <li>カテゴリ: {data.categories.length}件</li>
          <li>お知らせ: {data.announcements.length}件</li>
        </ul>
      </div>
    </div>
  );
}
