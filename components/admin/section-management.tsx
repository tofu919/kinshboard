"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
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
import type { PortalData, Section } from "@/types/portal";

type SectionManagementProps = {
  data: PortalData;
  onSave: (data: PortalData) => void;
};

export function SectionManagement({ data, onSave }: SectionManagementProps) {
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Section | null>(null);

  const sortedSections = [...data.sections].sort((a, b) => a.order - b.order);

  const handleSave = () => {
    if (!editingSection || !editingSection.name.trim()) {
      toast.error("セクション名を入力してください");
      return;
    }

    const exists = data.sections.some((s) => s.id === editingSection.id);
    const sections = exists
      ? data.sections.map((s) =>
          s.id === editingSection.id ? editingSection : s,
        )
      : [...data.sections, editingSection];

    onSave({ ...data, sections });
    toast.success(exists ? "セクションを更新しました" : "セクションを追加しました");
    setIsFormOpen(false);
    setEditingSection(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    const usedCount = data.links.filter(
      (l) => l.sectionId === deleteTarget.id,
    ).length;
    if (usedCount > 0) {
      toast.error(
        `このセクションは${usedCount}件のリンクで使用されています。先にリンクを変更してください。`,
      );
      setDeleteTarget(null);
      return;
    }
    const sections = data.sections.filter((s) => s.id !== deleteTarget.id);
    onSave({ ...data, sections });
    toast.success("セクションを削除しました");
    setDeleteTarget(null);
  };

  const moveSection = (section: Section, direction: "up" | "down") => {
    const sorted = [...data.sections].sort((a, b) => a.order - b.order);
    const index = sorted.findIndex((s) => s.id === section.id);
    const swapIndex = direction === "up" ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= sorted.length) return;

    const updated = sorted.map((s, i) => {
      if (i === index) return { ...s, order: sorted[swapIndex].order };
      if (i === swapIndex) return { ...s, order: sorted[index].order };
      return s;
    });

    onSave({ ...data, sections: updated });
    toast.success("表示順を変更しました");
  };

  const handleNew = () => {
    const maxOrder = Math.max(0, ...data.sections.map((s) => s.order));
    setEditingSection({
      id: generateId(),
      name: "",
      description: "",
      order: maxOrder + 1,
      isPublished: true,
    });
    setIsFormOpen(true);
  };

  const getUsageCount = (sectionId: string) =>
    data.links.filter((l) => l.sectionId === sectionId).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">セクション管理</h2>
          <p className="text-sm text-gray-500">部門や大きな区分の管理</p>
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
              <TableHead className="hidden md:table-cell">説明</TableHead>
              <TableHead>公開</TableHead>
              <TableHead>使用中</TableHead>
              <TableHead className="w-36">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedSections.map((section, index) => (
              <TableRow key={section.id}>
                <TableCell>{section.order}</TableCell>
                <TableCell className="font-medium">{section.name}</TableCell>
                <TableCell className="hidden max-w-[200px] truncate md:table-cell">
                  {section.description}
                </TableCell>
                <TableCell>
                  <Switch
                    checked={section.isPublished}
                    onCheckedChange={() => {
                      const sections = data.sections.map((s) =>
                        s.id === section.id
                          ? { ...s, isPublished: !s.isPublished }
                          : s,
                      );
                      onSave({ ...data, sections });
                    }}
                  />
                </TableCell>
                <TableCell>{getUsageCount(section.id)}件</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => moveSection(section, "up")}
                      disabled={index === 0}
                      aria-label="上に移動"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => moveSection(section, "down")}
                      disabled={index === sortedSections.length - 1}
                      aria-label="下に移動"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingSection(section);
                        setIsFormOpen(true);
                      }}
                      aria-label="編集"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(section)}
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
              {editingSection &&
              data.sections.some((s) => s.id === editingSection.id)
                ? "セクションを編集"
                : "セクションを追加"}
            </DialogTitle>
          </DialogHeader>
          {editingSection && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>名称 *</Label>
                <Input
                  value={editingSection.name}
                  onChange={(e) =>
                    setEditingSection({
                      ...editingSection,
                      name: e.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>説明</Label>
                <Textarea
                  value={editingSection.description}
                  onChange={(e) =>
                    setEditingSection({
                      ...editingSection,
                      description: e.target.value,
                    })
                  }
                  rows={2}
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={editingSection.isPublished}
                  onCheckedChange={(checked) =>
                    setEditingSection({
                      ...editingSection,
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
            <AlertDialogTitle>セクションを削除しますか？</AlertDialogTitle>
            <AlertDialogDescription>
              「{deleteTarget?.name}」を削除します。
              {deleteTarget &&
                getUsageCount(deleteTarget.id) > 0 &&
                ` このセクションは${getUsageCount(deleteTarget.id)}件のリンクで使用されています。`}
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
