import { Card, CardContent } from "@/components/ui";
import { BarChart3, TrendingUp } from "lucide-react";

export function SummaryCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="border-[#0033A0]/20 shadow-md">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Total Projects
              </p>
              <p className="font-bold text-2xl text-[#0033A0]">120</p>
            </div>
            <div className="w-12 h-12 bg-[#0033A0]/10 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-[#0033A0]" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-xs text-green-600">
              +12% from last period
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="border-green-200 shadow-md">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Success Rate</p>
              <p className="font-bold text-2xl text-green-600">78.5%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-xs text-green-600">+3.2% improvement</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
