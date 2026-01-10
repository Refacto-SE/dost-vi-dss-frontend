import React from "react";
import { Card, CardContent } from "../../ui/card";
import { Clock, Award, XCircle, LogOut } from "lucide-react";
import { Project } from "@/types/project-database";

interface SummaryCardsProps {
  projects: Project[];
}

export function SummaryCards({ projects }: SummaryCardsProps) {
  const ongoingCount = projects.filter(
    (p) => p.classification === "ongoing"
  ).length;
  const graduatedCount = projects.filter(
    (p) => p.classification === "graduated"
  ).length;
  const terminatedCount = projects.filter(
    (p) => p.classification === "terminated"
  ).length;
  const withdrawnCount = projects.filter(
    (p) => p.classification === "withdrawn"
  ).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
      <Card className="border-0 shadow-md bg-[#eef4ff] h-20">
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-[#2160d5] leading-tight">
                {ongoingCount}
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Ongoing</div>
            </div>
            <div className="w-10 h-10 bg-[#d2e0ff] rounded-full flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-[#2160d5]" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md bg-[#e9fbee] h-20">
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-[#28a745] leading-tight">
                {graduatedCount}
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Graduated</div>
            </div>
            <div className="w-10 h-10 bg-[#c2f0d1] rounded-full flex items-center justify-center flex-shrink-0">
              <Award className="w-5 h-5 text-[#28a745]" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Terminated Card */}
      <Card className="border-0 shadow-md bg-[#fff9e6] h-20">
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-[#ff9f00] leading-tight">
                {terminatedCount}
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Terminated</div>
            </div>
            <div className="w-10 h-10 bg-[#ffe5b2] rounded-full flex items-center justify-center flex-shrink-0">
              <XCircle className="w-5 h-5 text-[#ff9f00]" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md bg-[#fff0f0] h-20">
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-[#dc3545] leading-tight">
                {withdrawnCount}
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Withdrawn</div>
            </div>
            <div className="w-10 h-10 bg-[#ffcccb] rounded-full flex items-center justify-center flex-shrink-0">
              <LogOut className="w-5 h-5 text-[#dc3545]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
