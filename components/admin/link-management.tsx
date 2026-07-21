"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { LinkFormDialog } from "@/components/admin/link-form-dialog";
import { SERVICE_TYPE_CONFIG, SERVICE_TYPE_OPTIONS } from "@/lib/constants/service-types";
import { PRIMARY_BUTTON_CLASS } from "@/lib/constants/design";
import { generateId } from "@/lib/utils/id";
import type { AppLink, PortalData } from "@/types/portal";

type LinkManagementProps = {
  data: PortalData;
  onSave: (data: PortalData) => void;
};

export function LinkManagement({ data, onSave }: LinkManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterServiceType, setFilterServiceType] = useState("all");
  const [filterSectionId, setFilterSectionId] = useState("all");
  const [filterCategoryId, setFilterCategoryId] = useState("all");
  const [editingLink, setEditingLink] = useState<AppLink | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AppLink | null>(null);

  const filteredLinks = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return [...data.links]
      .sort((a, b) => a.order - b.order)
      .filter((link) => {
        if (filterServiceType !== "all" && link.serviceType !== filterServiceType)
          return false;
        if (filterSectionId !== "all" && link.sectionId !== filterSectionId)
          return false;
        if (filterCategoryId !== "all" && link.categoryId !== filterCategoryId)
          return false;
        if (!query) return true;
        return (
          link.name.toLowerCase().includes(query) ||
          link.url.toLowerCase().includes(query) ||
          link.description.toLowerCase().includes(query)
        );
      });
  }, [data.links, searchQuery, filterServiceType, filterSectionId, filterCategoryId]);

  const handleSaveLink = (link: AppLink) => {
    const exists = data.links.some((l) => l.id === link.id);
    const links = exists
      ? data.links.map((l) => (l.id === link.id ? link : l))
      : [...data.links, link];
    onSave({ ...data, links });
    toast.success(exists ? "リンクを更新しました" : "リンクを追加しました");
    setEditingLink(null);
    setIsFormOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    const links = data.links.filter((l) => l.id !== deleteTarget.id);
    onSave({ ...data, links });
    toast.success("リンクを削除しました");
    setDeleteTarget(null);
  };

  const handleTogglePublished = (link: AppLink) => {
    const links = data.links.map((l) =>
      l.id === link.id ? { ...l, isPublished: !l.isPublished } : l,
    );
    onSave({ ...data, links });
    toast.success(
      link.isPublished ? "リンクを非公開にしました" : "リンクを公開しました",
    );
  };

  const handleNewLink = () => {
    const maxOrder = Math.max(0, ...data.links.map((l) => l.order));
    setEditingLink({
      id: generateId(),
      name: "",
      url: "",
      description: "",
      serviceType: "kintone",
      sectionId: data.sections[0]?.id ?? "",
      categoryId: data.categories[0]?.id ?? "",
      tags: [],
      icon: "Globe",
      order: maxOrder + 1,
      isPublished: true,
      isRecommended: false,
      isNew: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setIsFormOpen(true);
  };

  const getSectionName = (id: string) =>
    data.sections.find((s) => s.id === id)?.name ?? "-";
  const getCategoryName = (id: string) =>
    data.categories.find((c) => c.id === id)?.name ?? "-";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">リンク管理</h2>
          <p className="text-sm text-gray-500">
            登録済みリンクの追加・編集・削除
          </p>
        </div>
        <Button onClick={handleNewLink} className={PRIMARY_BUTTON_CLASS}>
          <Plus className="mr-1.5 h-4 w-4" />
          新規登録
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <Input
          placeholder="キーワード検索..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-xs"
          aria-label="リンクを検索"
        />
        <Select
          value={filterServiceType}
          onValueChange={(v) => v && setFilterServiceType(v)}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="種別" />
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
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="セクション" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">すべて</SelectItem>
            {data.sections.map((s) => (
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
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="カテゴリ" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">すべて</SelectItem>
            {data.categories.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">順</TableHead>
              <TableHead>リンク名</TableHead>
              <TableHead>種別</TableHead>
              <TableHead>セクション</TableHead>
              <TableHead>カテゴリ</TableHead>
              <TableHead className="hidden md:table-cell">URL</TableHead>
              <TableHead>公開</TableHead>
              <TableHead className="w-24">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLinks.map((link) => (
              <TableRow key={link.id}>
                <TableCell>{link.order}</TableCell>
                <TableCell className="font-medium">{link.name}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={SERVICE_TYPE_CONFIG[link.serviceType].badgeClass}
                  >
                    {SERVICE_TYPE_CONFIG[link.serviceType].label}
                  </Badge>
                </TableCell>
                <TableCell>{getSectionName(link.sectionId)}</TableCell>
                <TableCell>{getCategoryName(link.categoryId)}</TableCell>
                <TableCell className="hidden max-w-[200px] truncate md:table-cell">
                  {link.url}
                </TableCell>
                <TableCell>
                  <Switch
                    checked={link.isPublished}
                    onCheckedChange={() => handleTogglePublished(link)}
                    aria-label={`${link.name}の公開状態を切り替え`}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingLink(link);
                        setIsFormOpen(true);
                      }}
                      aria-label={`${link.name}を編集`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(link)}
                      aria-label={`${link.name}を削除`}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <LinkFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        link={editingLink}
        data={data}
        onSave={handleSaveLink}
      />

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>リンクを削除しますか？</AlertDialogTitle>
            <AlertDialogDescription>
              「{deleteTarget?.name}」を削除します。この操作は取り消せません。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>キャンセル</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>削除</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
