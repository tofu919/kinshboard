"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { PRIMARY_BUTTON_CLASS } from "@/lib/constants/design";
import { generateId } from "@/lib/utils/id";
import type { Category, PortalData } from "@/types/portal";

type CategoryManagementProps = {
  data: PortalData;
  onSave: (data: PortalData) => void;
};

export function CategoryManagement({ data, onSave }: CategoryManagementProps) {
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  const sortedCategories = [...data.categories].sort(
    (a, b) => a.order - b.order,
  );

  const handleSave = () => {
    if (!editingCategory || !editingCategory.name.trim()) {
      toast.error("カテゴリ名を入力してください");
      return;
    }

    const exists = data.categories.some((c) => c.id === editingCategory.id);
    const categories = exists
      ? data.categories.map((c) =>
          c.id === editingCategory.id ? editingCategory : c,
        )
      : [...data.categories, editingCategory];

    onSave({ ...data, categories });
    toast.success(
      exists ? "カテゴリを更新しました" : "カテゴリを追加しました",
    );
    setIsFormOpen(false);
    setEditingCategory(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    const usedCount = data.links.filter(
      (l) => l.categoryId === deleteTarget.id,
    ).length;
    if (usedCount > 0) {
      toast.error(
        `このカテゴリは${usedCount}件のリンクで使用されています。先にリンクを変更してください。`,
      );
      setDeleteTarget(null);
      return;
    }
    const categories = data.categories.filter(
      (c) => c.id !== deleteTarget.id,
    );
    onSave({ ...data, categories });
    toast.success("カテゴリを削除しました");
    setDeleteTarget(null);
  };

  const moveCategory = (category: Category, direction: "up" | "down") => {
    const sorted = [...data.categories].sort((a, b) => a.order - b.order);
    const index = sorted.findIndex((c) => c.id === category.id);
    const swapIndex = direction === "up" ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= sorted.length) return;

    const updated = sorted.map((c, i) => {
      if (i === index) return { ...c, order: sorted[swapIndex].order };
      if (i === swapIndex) return { ...c, order: sorted[index].order };
      return c;
    });

    onSave({ ...data, categories: updated });
    toast.success("表示順を変更しました");
  };

  const handleNew = () => {
    const maxOrder = Math.max(0, ...data.categories.map((c) => c.order));
    setEditingCategory({
      id: generateId(),
      name: "",
      icon: "FolderOpen",
      order: maxOrder + 1,
      isPublished: true,
    });
    setIsFormOpen(true);
  };

  const getUsageCount = (categoryId: string) =>
    data.links.filter((l) => l.categoryId === categoryId).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">カテゴリ管理</h2>
          <p className="text-sm text-gray-500">業務カテゴリの管理</p>
        </div>
        <Button onClick={handleNew} className={PRIMARY_BUTTON_CLASS}>
          <Plus className="mr-1.5 h-4 w-4" />
          新規追加
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">順</TableHead>
              <TableHead>名称</TableHead>
              <TableHead>アイコン</TableHead>
              <TableHead>公開</TableHead>
              <TableHead>使用中</TableHead>
              <TableHead className="w-36">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCategories.map((category, index) => (
              <TableRow key={category.id}>
                <TableCell>{category.order}</TableCell>
                <TableCell className="font-medium">{category.name}</TableCell>
                <TableCell>{category.icon}</TableCell>
                <TableCell>
                  <Switch
                    checked={category.isPublished}
                    onCheckedChange={() => {
                      const categories = data.categories.map((c) =>
                        c.id === category.id
                          ? { ...c, isPublished: !c.isPublished }
                          : c,
                      );
                      onSave({ ...data, categories });
                    }}
                  />
                </TableCell>
                <TableCell>{getUsageCount(category.id)}件</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => moveCategory(category, "up")}
                      disabled={index === 0}
                      aria-label="上に移動"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => moveCategory(category, "down")}
                      disabled={index === sortedCategories.length - 1}
                      aria-label="下に移動"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingCategory(category);
                        setIsFormOpen(true);
                      }}
                      aria-label="編集"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(category)}
                      aria-label="削除"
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

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCategory &&
              data.categories.some((c) => c.id === editingCategory.id)
                ? "カテゴリを編集"
                : "カテゴリを追加"}
            </DialogTitle>
          </DialogHeader>
          {editingCategory && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>名称 *</Label>
                <Input
                  value={editingCategory.name}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      name: e.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>アイコン名（Lucide）</Label>
                <Input
                  value={editingCategory.icon}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      icon: e.target.value,
                    })
                  }
                  placeholder="FolderOpen"
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={editingCategory.isPublished}
                  onCheckedChange={(checked) =>
                    setEditingCategory({
                      ...editingCategory,
                      isPublished: checked,
                    })
                  }
                />
                <Label>公開</Label>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFormOpen(false)}>
              キャンセル
            </Button>
            <Button onClick={handleSave}>保存</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>カテゴリを削除しますか？</AlertDialogTitle>
            <AlertDialogDescription>
              「{deleteTarget?.name}」を削除します。
              {deleteTarget &&
                getUsageCount(deleteTarget.id) > 0 &&
                ` このカテゴリは${getUsageCount(deleteTarget.id)}件のリンクで使用されています。`}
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
