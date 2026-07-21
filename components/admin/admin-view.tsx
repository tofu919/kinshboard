"use client";

import { useState } from "react";
import {
  AdminHeader,
  AdminSidebar,
  type AdminTab,
} from "@/components/admin/admin-sidebar";
import { AnnouncementManagement } from "@/components/admin/announcement-management";
import { BasicSettingsForm } from "@/components/admin/basic-settings-form";
import { CategoryManagement } from "@/components/admin/category-management";
import { DataManagement } from "@/components/admin/data-management";
import { LinkManagement } from "@/components/admin/link-management";
import { SectionManagement } from "@/components/admin/section-management";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { usePortalData } from "@/hooks/use-portal-data";

export function AdminView() {
  const [activeTab, setActiveTab] = useState<AdminTab>("settings");
  const { data, isLoading, saveData, resetData, importData, exportData } =
    usePortalData();

  if (isLoading || !data) {
    return <LoadingSpinner />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "settings":
        return <BasicSettingsForm data={data} onSave={saveData} />;
      case "links":
        return <LinkManagement data={data} onSave={saveData} />;
      case "sections":
        return <SectionManagement data={data} onSave={saveData} />;
      case "categories":
        return <CategoryManagement data={data} onSave={saveData} />;
      case "announcements":
        return <AnnouncementManagement data={data} onSave={saveData} />;
      case "data":
        return (
          <DataManagement
            data={data}
            onSave={saveData}
            onReset={resetData}
            onImport={importData}
            onExport={exportData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f9fc] lg:flex-row">
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex flex-1 flex-col">
        <AdminHeader />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{renderContent()}</main>
      </div>
    </div>
  );
}
