import { Card, CardContent } from "@/components/ui";
import { TrendingUp, CheckCircle } from "lucide-react";

export function SuccessRate() {
  return (
    <div>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Success Rate</p>
              <p className="text-2xl font-bold text-[#0033A0]">88%</p>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +3% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-[#0033A0]/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-[#0033A0]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
