import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Skeleton } from "../ui";
import {
  TrendingUp,
  CheckCircle,
  BarChart3,
  Building2,
  List,
} from "lucide-react";

export function DashboardSkeleton() {
  return (
    <div className="max-w-5xl mx-auto space-y-6 mt-5">
      <div>
        <Card className="border-[#0033A0]/20 shadow-sm">
          <CardContent>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-gray-200 rounded-lg animate-pulse" />
                  <div className="space-y-1">
                    <div className="h-3 w-28 bg-gray-200 rounded animate-pulse" />
                    <div className="h-2 w-40 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-8 w-16 bg-gray-200 rounded animate-pulse"
                    />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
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
      <div>
        <Card className="border-[#0033A0]/20 shadow-md">
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <List className="w-5 h-5 text-[#0033A0]" />
                  Sector Performance
                </CardTitle>
                <CardDescription>
                  Loading sector performance data...
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-7 w-[180px] bg-gray-200 rounded animate-pulse" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-[32px_1fr_72px_64px_56px] sm:grid-cols-[32px_1fr_80px_80px_64px] gap-x-2 px-3 py-1.5 text-[10px] text-muted-foreground uppercase tracking-wider border-b">
              <span>#</span>
              <span>Sector</span>
              <span className="text-right">Success</span>
              <span className="text-right">Projects</span>
              <span className="text-right">Trend</span>
            </div>
            <div className="max-h-[400px] overflow-y-auto">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[32px_1fr_72px_64px_56px] sm:grid-cols-[32px_1fr_80px_80px_64px] gap-x-2 px-3 py-2.5 border-b border-gray-50"
                >
                  <div className="h-3 w-4 bg-gray-200 rounded animate-pulse" />
                  <div className="space-y-1">
                    <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
                    <div className="h-1 w-20 bg-gray-200 rounded animate-pulse" />
                  </div>
                  <div className="h-3 w-12 bg-gray-200 rounded animate-pulse justify-self-end" />
                  <div className="h-3 w-10 bg-gray-200 rounded animate-pulse justify-self-end" />
                  <div className="h-3 w-8 bg-gray-200 rounded animate-pulse justify-self-end" />
                </div>
              ))}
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
            <CardDescription>Loading success trend data...</CardDescription>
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
            <CardDescription>Loading success factors data...</CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="w-full h-[300px]" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Evaluations</CardTitle>
            <CardDescription>Loading AI evaluation results...</CardDescription>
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
