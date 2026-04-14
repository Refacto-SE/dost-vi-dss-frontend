"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/auth.context";
import { MANUAL_SECTIONS } from "./constants";
import { AuthLoadingScreen } from "@/components/auth/AuthLoadingScreen";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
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

  const visibleSections = MANUAL_SECTIONS.filter((section) =>
    user ? section.allowedRoles.includes(user.role) : false
    user ? section.allowedRoles.includes(user.role) : false
  );

  const isCurrentVisible = visibleSections.some(
    (sec) => sec.id === activeSectionId
  );
  const displayedSectionId = isCurrentVisible
    ? activeSectionId
    : (visibleSections[0]?.id ?? "");

  if (!ready || !user) {
    return <AuthLoadingScreen />;
  const displayedSectionId = isCurrentVisible
    ? activeSectionId
    : (visibleSections[0]?.id ?? "");

  if (!ready || !user) {
    return <AuthLoadingScreen />;
  }

  const currentIndex = visibleSections.findIndex(
    (sec) => sec.id === displayedSectionId
    (sec) => sec.id === displayedSectionId
  );
  const prevSection =
    currentIndex > 0 ? visibleSections[currentIndex - 1] : null;
  const nextSection =
    currentIndex < visibleSections.length - 1
      ? visibleSections[currentIndex + 1]
      : null;

  const renderActiveSection = () => {
    switch (displayedSectionId) {
    switch (displayedSectionId) {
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
    <div className="flex min-h-0 flex-col pb-5 pt-5">
      <div className="mb-4 text-center">
        <div className="mb-2 flex items-center justify-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-primary">
            User Manual
          </h1>
          <h1 className="text-3xl font-semibold tracking-tight text-primary">
            User Manual
          </h1>
        </div>
        <p className="text-slate-600">
          Practical guide for using each module in DOST VI DSS
        </p>
        <p className="text-slate-600">
          Practical guide for using each module in DOST VI DSS
        </p>
      </div>

      <div className="sticky top-2 z-30 mb-6 rounded-2xl border border-slate-200/80 bg-white/70 p-2 shadow-[0_8px_24px_rgba(2,6,23,0.08)] backdrop-blur-md supports-[backdrop-filter]:bg-white/65">
        <div className="pointer-events-none absolute inset-x-0 -bottom-3 h-3 rounded-b-2xl bg-gradient-to-b from-slate-200/25 to-transparent" />
        <nav className="flex flex-wrap gap-2">
          {visibleSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSectionId(section.id)}
              className={`shrink-0 whitespace-nowrap cursor-pointer rounded-lg px-3 py-2 text-[13px] leading-none font-medium transition-colors sm:text-sm ${
                displayedSectionId === section.id
                  ? "bg-[#0033A0] text-white shadow-[0_4px_10px_rgba(0,51,160,0.24)]"
                  : "text-slate-700 hover:bg-[#FCD116]/35 hover:text-slate-900"
              }`}
            >
              {section.title}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex flex-1 flex-col items-center">
        <div className="w-full max-w-5xl rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm">
      <div className="flex flex-1 flex-col items-center">
        <div className="w-full max-w-5xl rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm">
          {renderActiveSection()}
        </div>

        <div className="mt-8 flex w-full max-w-5xl items-center justify-between border-t border-slate-200 pt-6">
        <div className="mt-8 flex w-full max-w-5xl items-center justify-between border-t border-slate-200 pt-6">
          {prevSection ? (
            <button
              onClick={() => setActiveSectionId(prevSection.id)}
              className="group flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50"
              className="group flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4 text-slate-500" />
              <span className="font-medium">{prevSection.title}</span>
              <ChevronLeft className="h-4 w-4 text-slate-500" />
              <span className="font-medium">{prevSection.title}</span>
            </button>
          ) : (
            <div />
          )}

          {nextSection ? (
            <button
              onClick={() => setActiveSectionId(nextSection.id)}
              className="group flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50"
            >
              <span className="font-medium">{nextSection.title}</span>
              <ChevronRight className="h-4 w-4 text-slate-500" />
              className="group flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50"
            >
              <span className="font-medium">{nextSection.title}</span>
              <ChevronRight className="h-4 w-4 text-slate-500" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
