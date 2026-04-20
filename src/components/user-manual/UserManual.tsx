"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/auth.context";
import { MANUAL_SECTIONS } from "./constants";
import { AuthLoadingScreen } from "@/components/auth/AuthLoadingScreen";
import { DashboardManual } from "./sections/DashboardManual";
import { UploadProjectManual } from "./sections/UploadProjectManual";
import { ProjectDatabaseManual } from "./sections/ProjectDatabaseManual";
import { PredictionManual } from "./sections/PredictionManual";
import { RecommendationManual } from "./sections/RecommendationManual";
import { SettingsManual } from "./sections/SettingsManual";
import { AdminDashboardManual } from "./sections/AdminDashboardManual";
import { UserManagementManual } from "./sections/UserManagementManual";
import { GettingStartedManual } from "./sections/GettingStartedManual";

export function UserManual() {
  const { user, ready } = useAuth();
  const [activeSectionId, setActiveSectionId] =
    useState<string>("getting-started");

  if (!ready || !user) {
    return <AuthLoadingScreen />;
  }

  const visibleSections = MANUAL_SECTIONS.filter((section) =>
    section.allowedRoles.includes(user.role)
  );

  const isCurrentVisible = visibleSections.some(
    (sec) => sec.id === activeSectionId
  );
  if (!isCurrentVisible && visibleSections.length > 0) {
    setActiveSectionId(visibleSections[0].id);
  }

  const currentIndex = visibleSections.findIndex(
    (sec) => sec.id === activeSectionId
  );
  const prevSection =
    currentIndex > 0 ? visibleSections[currentIndex - 1] : null;
  const nextSection =
    currentIndex < visibleSections.length - 1
      ? visibleSections[currentIndex + 1]
      : null;

  const renderActiveSection = () => {
    switch (activeSectionId) {
      case "getting-started":
        return <GettingStartedManual />;
      case "dashboard":
        return <DashboardManual />;
      case "upload-project":
        return <UploadProjectManual />;
      case "project-database":
        return <ProjectDatabaseManual />;
      case "ai-prediction":
        return <PredictionManual />;
      case "recommendation":
        return <RecommendationManual />;
      case "settings":
        return <SettingsManual />;
      case "admin-dashboard":
        return <AdminDashboardManual />;
      case "user-management":
        return <UserManagementManual />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-0">
      {/* Page Header — given extra vertical breathing room vs the app header above */}
      <div className="pb-6 mb-2 border-b border-gray-200">
        <div className="flex items-center justify-center gap-3 mt-4">
          <div className="flex flex-col items-center">
            <h1 className="text-xl justify-center font-bold text-gray-900 leading-tight">
              User Manual
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Step-by-step documentation for every module in the system
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Tab Navigation — full-width sticky bar */}
      <div className="sticky -top-1 z-30 -mx-6 px-6 mb-8 bg-white border-b border-gray-200">
        <nav className="flex gap-0 overflow-x-auto scrollbar-none">
          {visibleSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSectionId(section.id)}
              className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${
                activeSectionId === section.id
                  ? "border-blue-600 text-blue-700 bg-blue-50/50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {section.title}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center">
        <div className="w-full max-w-5xl rounded-2xl border border-gray-200/80 bg-linear-to-b from-white to-slate-50 p-6 shadow-sm">
          {renderActiveSection()}
        </div>

        {/* Prev / Next navigation */}
        <div className="w-full max-w-5xl mt-12 pt-6 border-t border-gray-100 flex items-center justify-between">
          {prevSection ? (
            <button
              onClick={() => setActiveSectionId(prevSection.id)}
              className="group flex flex-col items-start"
            >
              <span className="text-xs text-gray-400 mb-0.5">Previous</span>
              <span className="text-sm font-medium text-blue-600 group-hover:text-blue-800 transition-colors">
                ← {prevSection.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextSection ? (
            <button
              onClick={() => setActiveSectionId(nextSection.id)}
              className="group flex flex-col items-end"
            >
              <span className="text-xs text-gray-400 mb-0.5">Next</span>
              <span className="text-sm font-medium text-blue-600 group-hover:text-blue-800 transition-colors">
                {nextSection.title} →
              </span>
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
