import React from "react";
import { Card, CardContent } from "../../ui/card";
import { GradientBorder } from "../../ui/gradientborder";
import { Clock, Award, XCircle } from "lucide-react";
import { Project } from "../types";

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
      {/* Ongoing Card */}
      <GradientBorder
        from="from-blue-200"
        via="via-blue-100"
        to="to-purple-200"
      >
        <Card className="border-blue-200 shadow-md h-30">
          <CardContent className="p-4">
            <div className="flex items-start justify-between -mt-3">
              <div>
                <div className="text-2xl font-bold text-blue-700">
                  {ongoingCount}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Ongoing
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-700" />
              </div>
            </div>
          </CardContent>
        </Card>
      </GradientBorder>

      {/* Graduated Card */}
      <Card className="border-green-200 shadow-md h-30">
        <CardContent className="p-4">
          <div className="flex items-start justify-between -mt-3">
            <div>
              <div className="text-2xl font-bold text-green-600">
                {graduatedCount}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Graduated
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Terminated Card */}
      <Card className="border-[#CE1126]/20 shadow-md h-30">
        <CardContent className="p-4">
          <div className="flex items-start justify-between -mt-3">
            <div>
              <div className="text-2xl font-bold text-[#CE1126]">
                {terminatedCount}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Terminated
              </div>
            </div>
            <div className="w-12 h-12 bg-[#CE1126]/10 rounded-xl flex items-center justify-center">
              <XCircle className="w-6 h-6 text-[#CE1126]" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Withdrawn Card */}
      <Card className="border-orange-200 shadow-md h-30">
        <CardContent className="p-4">
          <div className="flex items-start justify-between -mt-3">
            <div>
              <div className="text-2xl font-bold text-orange-700">
                {withdrawnCount}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Withdrawn
              </div>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <XCircle className="w-6 h-6 text-orange-700" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
