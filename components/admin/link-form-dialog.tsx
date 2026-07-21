"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SERVICE_TYPE_OPTIONS } from "@/lib/constants/service-types";
import { PRIMARY_BUTTON_CLASS } from "@/lib/constants/design";
import { validateRequired, validateUrl } from "@/lib/utils/validation";
import type { AppLink, PortalData, ServiceType } from "@/types/portal";

type LinkFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  link: AppLink | null;
  data: PortalData;
  onSave: (link: AppLink) => void;
};

function LinkFormContent({
  link,
  data,
  onSave,
  onClose,
}: {
  link: AppLink;
  data: PortalData;
  onSave: (link: AppLink) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState<AppLink>(link);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const newErrors: Record<string, string> = {};
    const nameError = validateRequired(form.name, "リンク名");
    const urlError = validateUrl(form.url);
    if (nameError) newErrors.name = nameError;
    if (urlError) newErrors.url = urlError;
    if (!form.sectionId) newErrors.sectionId = "セクションを選択してください";
    if (!form.categoryId) newErrors.categoryId = "カテゴリを選択してください";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      ...form,
      tags: form.tags,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>
          {data.links.some((l) => l.id === form.id)
            ? "リンクを編集"
            : "リンクを新規登録"}
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="linkName">リンク名 *</Label>
            <Input
              id="linkName"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkUrl">URL *</Label>
            <Input
              id="linkUrl"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              placeholder="https://example.cybozu.com/k/123/"
            />
            {errors.url && (
              <p className="text-sm text-red-500">{errors.url}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkDesc">説明</Label>
            <Textarea
              id="linkDesc"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>サービス種別</Label>
              <Select
                value={form.serviceType}
                onValueChange={(v) => {
                  if (v) setForm({ ...form, serviceType: v as ServiceType });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_TYPE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="linkOrder">表示順</Label>
              <Input
                id="linkOrder"
                type="number"
                value={form.order}
                onChange={(e) =>
                  setForm({
                    ...form,
                    order: parseInt(e.target.value, 10) || 0,
                  })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>セクション *</Label>
              <Select
                value={form.sectionId}
                onValueChange={(v) => {
                  if (v) setForm({ ...form, sectionId: v });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {data.sections.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.sectionId && (
                <p className="text-sm text-red-500">{errors.sectionId}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>カテゴリ *</Label>
              <Select
                value={form.categoryId}
                onValueChange={(v) => {
                  if (v) setForm({ ...form, categoryId: v });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {data.categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.categoryId && (
                <p className="text-sm text-red-500">{errors.categoryId}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkTags">タグ（カンマ区切り）</Label>
            <Input
              id="linkTags"
              value={form.tags.join(", ")}
              onChange={(e) =>
                setForm({
                  ...form,
                  tags: e.target.value
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkIcon">アイコン名（Lucide）</Label>
            <Input
              id="linkIcon"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
              placeholder="Globe"
            />
          </div>

          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Switch
                id="linkPublished"
                checked={form.isPublished}
                onCheckedChange={(checked) =>
                  setForm({ ...form, isPublished: checked })
                }
              />
              <Label htmlFor="linkPublished">公開</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="linkRecommended"
                checked={form.isRecommended}
                onCheckedChange={(checked) =>
                  setForm({ ...form, isRecommended: checked })
                }
              />
              <Label htmlFor="linkRecommended">おすすめ</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="linkNew"
                checked={form.isNew}
                onCheckedChange={(checked) =>
                  setForm({ ...form, isNew: checked })
                }
              />
              <Label htmlFor="linkNew">新着</Label>
            </div>
          </div>
        </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          キャンセル
        </Button>
        <Button onClick={handleSave} className={PRIMARY_BUTTON_CLASS}>
          保存
        </Button>
      </DialogFooter>
    </>
  );
}

export function LinkFormDialog({
  open,
  onOpenChange,
  link,
  data,
  onSave,
}: LinkFormDialogProps) {
  if (!link) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <LinkFormContent
          key={link.id + link.updatedAt}
          link={link}
          data={data}
          onSave={onSave}
          onClose={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
