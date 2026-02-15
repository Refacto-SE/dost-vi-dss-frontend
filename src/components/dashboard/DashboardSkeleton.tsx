import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Skeleton } from "../ui";
import { TrendingUp, CheckCircle, BarChart3, Building2 } from "lucide-react";

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Success Rate</p>
                <Skeleton className="h-8 w-20 mt-1" />
                <Skeleton className="h-4 w-40 mt-2" />
              </div>
              <div className="w-12 h-12 bg-[#0033A0]/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-[#0033A0]" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Total Projects</p>
                <Skeleton className="h-8 w-24 mt-1" />
                <Skeleton className="h-4 w-36 mt-2" />
              </div>
              <div className="w-12 h-12 bg-[#FCD116]/20 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-[#FCD116]" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#0033A0]" />
              Success Rate Trend
            </CardTitle>
            <CardDescription>
              Monthly success rate over the past 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="w-full h-[250px]" />
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#0033A0]" />
              Top Success Factors
            </CardTitle>
            <CardDescription>
              Average factor scores across all successful projects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="w-full h-[300px]" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Evaluations</CardTitle>
            <CardDescription>Latest AI evaluation results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-5 w-12" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
