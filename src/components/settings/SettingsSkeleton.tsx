import { User, Shield, SlidersIcon } from "lucide-react";
import { useAuth } from "@/contexts/auth.context";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Skeleton,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Separator,
} from "../ui";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Skeleton,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Separator,
} from "../ui";
import { SettingsHeader } from "./settings-header";

export function SettingsSkeleton() {
  const { user } = useAuth();

  const isAdmin = user?.role === "ADMIN";

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <SettingsHeader />

      <Tabs
        defaultValue={isAdmin ? "general" : "profile"}
        className="space-y-6"
      >
        <TabsList
          className={`grid w-full ${isAdmin ? "grid-cols-3" : "grid-cols-2"} border border-slate-200/80 bg-white/80 p-1 shadow-sm backdrop-blur-sm`}
          className={`grid w-full ${isAdmin ? "grid-cols-3" : "grid-cols-2"} border border-slate-200/80 bg-white/80 p-1 shadow-sm backdrop-blur-sm`}
        >
          {isAdmin && (
            <TabsTrigger
              value="general"
              className="flex items-center gap-2 cursor-pointer data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
            >
              <SlidersIcon className="w-4 h-4" />
              General
            </TabsTrigger>
          )}
          <TabsTrigger
            value="profile"
            className="flex items-center gap-2 cursor-pointer data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="flex items-center gap-2 cursor-pointer data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
          >
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* General */}
        <TabsContent value="general" className="space-y-6">
          <Card className="min-h-100 border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
            <div className="flex gap-2">
              <div className="w-2/3">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-[#0033A0] text-lg tracking-tight">
                    <Skeleton className="h-5 w-5 rounded-full" />
                    <Skeleton className="h-6 w-60 rounded" />
                  </CardTitle>
                  <Skeleton className="mt-1 h-4 w-92 max-w-full rounded" />
                </CardHeader>

                <CardContent className="space-y-5">
                  <div className="space-y-5">
                    {[...Array(2)].map((_, i) => (
                      <div key={i} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="space-y-2">
                            <Skeleton className="h-6 w-64 rounded" />
                            <Skeleton className="h-4 w-[430px] max-w-full rounded" />
                          </div>
                          <Skeleton className="h-8 w-18 rounded-md" />
                        </div>
                        <Skeleton className="h-2.5 w-full rounded" />
                        <div className="flex justify-between">
                          <Skeleton className="h-4 w-8 rounded" />
                          <Skeleton className="h-4 w-8 rounded" />
                        </div>
                        {i === 0 && <Separator />}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-center pt-2">
                    <Skeleton className="h-10 w-full rounded-md" />
                  </div>
                </CardContent>
              </div>

              <div className="w-1/3 pr-2">
                <div className="mr-6 h-full rounded-lg border border-slate-200/80 bg-white/80 p-3 shadow-sm backdrop-blur-sm">
                  <Skeleton className="mb-2 h-6 w-52 max-w-full rounded" />
                  <div className="space-y-2">
                    <Skeleton className="h-24 w-full rounded-md" />
                    <Skeleton className="h-24 w-full rounded-md" />
                    <Skeleton className="h-24 w-full rounded-md" />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Profile */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="min-h-100 border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                <Skeleton className="h-5 w-5 rounded-full" />
                <Skeleton className="h-6 w-48 rounded" />
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-5">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-32 rounded" />
                    <Skeleton className="h-10 w-full rounded" />
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-10 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-40 rounded" />
                    <Skeleton className="h-10 w-full rounded" />
                  </div>
                </div>
                <div className="space-y-5">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-28 rounded" />
                    <Skeleton className="h-10 w-full rounded" />
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-10 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-28 rounded" />
                    <Skeleton className="h-10 w-full rounded" />
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-10 rounded" />
                    </div>
                  </div>
                </div>
              </div>
              <Separator />
              <div className="flex justify-end">
                <Skeleton className="h-10 w-40 rounded" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6">
          <Card className="min-h-100 border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
          <Card className="min-h-100 border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
            <div className="flex justify-between gap-6">
              <div className="w-1/2">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                    <Skeleton className="w-5 h-5 rounded" />
                    <Skeleton className="h-6 w-40 rounded" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="max-w-md space-y-4">
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-32 rounded" />
                      <Skeleton className="h-10 w-full rounded" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-32 rounded" />
                      <Skeleton className="h-10 w-full rounded" />
                      <Skeleton className="h-4 w-64 mt-1 rounded" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-40 rounded" />
                      <Skeleton className="h-10 w-full rounded" />
                    </div>
                    <Skeleton className="h-10 w-full rounded" />
                  </div>
                </CardContent>
              </div>
              <div className="w-1/2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Skeleton className="w-5 h-5 rounded" />
                    <Skeleton className="h-6 w-48 rounded" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-36 rounded" />
                      <Skeleton className="h-4 w-64 rounded" />
                    </div>
                    <Skeleton className="h-10 w-32 rounded" />
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
