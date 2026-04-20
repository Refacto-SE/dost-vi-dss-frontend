import { User, Shield, SlidersIcon } from "lucide-react";
import { useAuth } from "@/contexts/auth.context";
import { Separator } from "@radix-ui/react-separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import { Card, CardHeader, CardTitle, CardContent, Skeleton } from "../ui";
import { SettingsHeader } from "./settings-header";

export function SettingsSkeleton() {
  const { user } = useAuth();

  const isAdmin = user?.role === "ADMIN";

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      <SettingsHeader />

      <Tabs
        defaultValue={isAdmin ? "general" : "profile"}
        className="space-y-6"
      >
        <TabsList
          className={`grid w-full ${isAdmin ? "grid-cols-3" : "grid-cols-2"} bg-linear-to-r from-[#0033A0]/5 to-[#FCD116]/5 p-1 place-items-center`}
        >
          {isAdmin && (
            <TabsTrigger
              value="general"
              className="flex w-full items-center justify-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white rounded-md"
            >
              <SlidersIcon className="w-4 h-4" />
              General
            </TabsTrigger>
          )}
          <TabsTrigger
            value="profile"
            className="flex w-full items-center justify-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white rounded-md"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="flex w-full items-center justify-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white rounded-md"
          >
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* General */}
        <TabsContent value="general" className="space-y-6">
          <Card className="border-[#0033A0]/20 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                <Skeleton className="w-8 h-8 rounded" />
                <Skeleton className="h-8 w-56 rounded" />
              </CardTitle>
              <Skeleton className="h-5 w-80 mt-2 mb-6 rounded" />
            </CardHeader>

            <CardContent className="space-y-8">
              <div className="space-y-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Skeleton className="h-10 w-40 rounded" />
                      <Skeleton className="h-8 w-24 rounded" />
                    </div>
                    <Skeleton className="h-3 w-full rounded" />
                    <div className="flex justify-between">
                      <Skeleton className="h-5 w-5 rounded" />
                      <Skeleton className="h-5 w-5 rounded" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-5">
                <Skeleton className="h-24 w-full rounded" />
                <Skeleton className="h-24 w-full rounded" />
                <Skeleton className="h-24 w-full rounded" />
              </div>

              <div className="flex justify-end">
                <Skeleton className="h-10 w-48 rounded" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Profile */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="border-[#0033A0]/20 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                <Skeleton className="w-5 h-5 rounded" />
                <Skeleton className="h-6 w-48 rounded" />
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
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
                <div className="space-y-4">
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
          <Card className="border-[#0033A0]/20 shadow-md">
            <div className="flex justify-between gap-6">
              <div className="w-1/2">
                <CardHeader>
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
                  <CardTitle className="flex items-center gap-2 text-[#0033A0]">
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
