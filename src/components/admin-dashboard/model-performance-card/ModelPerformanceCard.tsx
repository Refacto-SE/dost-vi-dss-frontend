import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import {
  BookOpen,
  CheckCircle,
  Clock as ClockIcon,
  GitBranch,
} from "lucide-react";

export function ModelPerformanceCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <ClockIcon className="w-5 h-5 text-[#0033A0]" />
              AI Model Performance
            </CardTitle>
            <CardDescription>
              Training metrics and accuracy trends
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Clock className="w-4 h-4" />
            History
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Prediction Accuracy */}
          <div>
            <div className="mb-4">
              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Prediction Accuracy
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-4xl font-bold">94.2%</span>
                    <span className="text-sm text-green-600">
                      +1.4% vs last version
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Target</p>
                  <p className="text-lg font-semibold">95.0%</p>
                </div>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-emerald-500 via-green-400 to-cyan-400"
                  style={{ width: "94.2%" }}
                />
              </div>
            </div>
          </div>

          {/* Model Statistics */}
          <div className="pt-2">
            <div className="grid grid-cols-4 gap-4">
              <div className="flex flex-col items-start space-y-2 border border-gray-200 rounded-lg p-4">
                <BookOpen className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    Training Samples
                  </p>
                  <p className="text-lg font-semibold">1,247</p>
                </div>
              </div>

              <div className="flex flex-col items-start space-y-2 border border-gray-200 rounded-lg p-4">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    Feedback Corrections
                  </p>
                  <p className="text-lg font-semibold">342</p>
                  <p className="text-xs text-muted-foreground">
                    28 pending review
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start space-y-2 border border-gray-200 rounded-lg p-4">
                <ClockIcon className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Last Updated</p>
                  <p className="text-lg font-semibold">2h ago</p>
                  <p className="text-xs text-muted-foreground">&nbsp;</p>
                </div>
              </div>

              <div className="flex flex-col items-start space-y-2 border border-gray-200 rounded-lg p-4">
                <GitBranch className="w-5 h-5 text-teal-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Version</p>
                  <p className="text-lg font-semibold">v2.3.1</p>
                  <p className="text-xs text-muted-foreground">
                    Stable release
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
