"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { PRIMARY_BUTTON_CLASS } from "@/lib/constants/design";
import type { PortalData, PortalSettings } from "@/types/portal";

type BasicSettingsFormProps = {
  data: PortalData;
  onSave: (data: PortalData) => void;
};

export function BasicSettingsForm({ data, onSave }: BasicSettingsFormProps) {
  const [settings, setSettings] = useState<PortalSettings>(data.settings);

  const handleSave = () => {
    onSave({ ...data, settings });
    toast.success("基本設定を保存しました");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">基本設定</h2>
        <p className="text-sm text-gray-500">
          ポータルの表示に関する基本設定を行います
        </p>
      </div>

      <div className="max-w-2xl space-y-5 rounded-xl border border-gray-200 bg-white p-6">
        <div className="space-y-2">
          <Label htmlFor="portalName">ポータル名</Label>
          <Input
            id="portalName"
            value={settings.portalName}
            onChange={(e) =>
              setSettings({ ...settings, portalName: e.target.value })
            }
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="subtitle">サブタイトル</Label>
          <Input
            id="subtitle"
            value={settings.subtitle}
            onChange={(e) =>
              setSettings({ ...settings, subtitle: e.target.value })
            }
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="welcomeMessage">ウェルカムメッセージ</Label>
          <Textarea
            id="welcomeMessage"
            value={settings.welcomeMessage}
            onChange={(e) =>
              setSettings({ ...settings, welcomeMessage: e.target.value })
            }
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="initialItems">
            1セクションあたりの初期表示件数
          </Label>
          <Input
            id="initialItems"
            type="number"
            min={1}
            max={50}
            value={settings.initialItemsPerSection}
            onChange={(e) =>
              setSettings({
                ...settings,
                initialItemsPerSection: parseInt(e.target.value, 10) || 6,
              })
            }
          />
        </div>

        <div className="space-y-4 border-t border-gray-100 pt-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="showHeader">ヘッダーを表示</Label>
            <Switch
              id="showHeader"
              checked={settings.showHeader}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, showHeader: checked })
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="showFavorites">お気に入りセクションを表示</Label>
            <Switch
              id="showFavorites"
              checked={settings.showFavorites}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, showFavorites: checked })
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="showRecent">最近使用したリンクを表示</Label>
            <Switch
              id="showRecent"
              checked={settings.showRecentLinks}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, showRecentLinks: checked })
              }
            />
          </div>
        </div>

        <Button onClick={handleSave} className={PRIMARY_BUTTON_CLASS}>
          保存
        </Button>
      </div>
    </div>
  );
}
