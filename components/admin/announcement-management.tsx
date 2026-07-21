"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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
import { formatDateForInput } from "@/lib/utils/date";
import { generateId } from "@/lib/utils/id";
import type { Announcement, PortalData } from "@/types/portal";

type AnnouncementManagementProps = {
  data: PortalData;
  onSave: (data: PortalData) => void;
};

export function AnnouncementManagement({
  data,
  onSave,
}: AnnouncementManagementProps) {
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Announcement | null>(null);

  const handleSave = () => {
    if (!editing || !editing.title.trim()) {
      toast.error("タイトルを入力してください");
      return;
    }

    const exists = data.announcements.some((a) => a.id === editing.id);
    const announcements = exists
      ? data.announcements.map((a) => (a.id === editing.id ? editing : a))
      : [...data.announcements, editing];

    onSave({ ...data, announcements });
    toast.success(exists ? "お知らせを更新しました" : "お知らせを追加しました");
    setIsFormOpen(false);
    setEditing(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    const announcements = data.announcements.filter(
      (a) => a.id !== deleteTarget.id,
    );
    onSave({ ...data, announcements });
    toast.success("お知らせを削除しました");
    setDeleteTarget(null);
  };

  const handleNew = () => {
    setEditing({
      id: generateId(),
      title: "",
      body: "",
      isPublished: true,
      isHighlighted: false,
      startDate: null,
      endDate: null,
    });
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">お知らせ管理</h2>
          <p className="text-sm text-gray-500">ダッシュボードに表示するお知らせ</p>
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
              <TableHead>タイトル</TableHead>
              <TableHead>公開</TableHead>
              <TableHead>強調</TableHead>
              <TableHead>表示期間</TableHead>
              <TableHead className="w-24">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.announcements.map((announcement) => (
              <TableRow key={announcement.id}>
                <TableCell className="font-medium">
                  {announcement.title}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={announcement.isPublished ? "default" : "secondary"}
                  >
                    {announcement.isPublished ? "公開" : "非公開"}
                  </Badge>
                </TableCell>
                <TableCell>
                  {announcement.isHighlighted ? "あり" : "-"}
                </TableCell>
                <TableCell className="text-sm text-gray-500">
                  {announcement.startDate ?? "開始日なし"} 〜{" "}
                  {announcement.endDate ?? "終了日なし"}
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditing(announcement);
                        setIsFormOpen(true);
                      }}
                      aria-label="編集"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(announcement)}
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
              {editing &&
              data.announcements.some((a) => a.id === editing.id)
                ? "お知らせを編集"
                : "お知らせを追加"}
            </DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>タイトル *</Label>
                <Input
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({ ...editing, title: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>本文</Label>
                <Textarea
                  value={editing.body}
                  onChange={(e) =>
                    setEditing({ ...editing, body: e.target.value })
                  }
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>表示開始日</Label>
                  <Input
                    type="date"
                    value={formatDateForInput(editing.startDate)}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        startDate: e.target.value || null,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>表示終了日</Label>
                  <Input
                    type="date"
                    value={formatDateForInput(editing.endDate)}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        endDate: e.target.value || null,
                      })
                    }
                  />
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={editing.isPublished}
                    onCheckedChange={(checked) =>
                      setEditing({ ...editing, isPublished: checked })
                    }
                  />
                  <Label>公開</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={editing.isHighlighted}
                    onCheckedChange={(checked) =>
                      setEditing({ ...editing, isHighlighted: checked })
                    }
                  />
                  <Label>強調表示</Label>
                </div>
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
            <AlertDialogTitle>お知らせを削除しますか？</AlertDialogTitle>
            <AlertDialogDescription>
              「{deleteTarget?.title}」を削除します。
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
