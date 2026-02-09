import {
  User,
  Shield,
  Settings as SettingsIcon,
  Save,
  Lock,
  AlertTriangle,
  SlidersIcon,
  TrendingUp,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
// import { useAuth } from '@/contexts/auth.context';
import { Separator } from "@radix-ui/react-separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Skeleton,
  Button,
  Input,
  Label,
} from "../ui";

export function SettingsSkeleton() {
  const isAdmin = true;
  //   const { isAdmin } = useAuth();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <SettingsIcon className="w-6 h-6 text-[#0033A0]" />
          <h1 className="text-2xl font-bold text-[#0033A0]">Settings</h1>
        </div>
        <p className="text-muted-foreground">
          Manage your account, system preferences, and application settings
        </p>
      </div>

      <Tabs
        defaultValue={isAdmin ? "general" : "profile"}
        className="space-y-6"
      >
        <TabsList
          className={`grid w-full ${isAdmin ? "grid-cols-3" : "grid-cols-2"} bg-gradient-to-r from-[#0033A0]/5 to-[#FCD116]/5 p-1`}
        >
          {isAdmin && (
            <TabsTrigger
              value="general"
              className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
            >
              <SlidersIcon className="w-4 h-4" />
              General
            </TabsTrigger>
          )}
          <TabsTrigger
            value="profile"
            className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
          >
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>
        {isAdmin && (
          <TabsContent value="general" className="space-y-6">
            <Card className="border-[#0033A0]/20 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                  <TrendingUp className="w-5 h-5" />
                  Success Rate Classification
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-2">
                  Configure threshold values to classify project success rates
                </p>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        High Success Threshold
                      </Label>
                      <Skeleton className="h-4 w-64" />
                    </div>
                    <Skeleton className="h-7 w-16 rounded-full" />
                  </div>
                  <Skeleton className="w-full h-2 rounded-full" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#FCD116]"></div>
                        Moderate Success Threshold
                      </Label>
                      <Skeleton className="h-4 w-64" />
                    </div>
                    <Skeleton className="h-7 w-16 rounded-full" />
                  </div>
                  <Skeleton className="w-full h-2 rounded-full" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>30%</span>
                    <span>80%</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#CE1126]"></div>
                        At Risk Threshold
                      </Label>
                      <Skeleton className="h-4 w-48" />
                    </div>
                    <Skeleton className="h-7 w-16 rounded-full" />
                  </div>
                  <div className="p-4 bg-[#CE1126]/5 rounded-lg border border-[#CE1126]/20">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-[#CE1126] flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-[#CE1126]">
                        <p className="font-medium">Automatic Classification</p>
                        <p className="mt-1">
                          This threshold is automatically set to values below
                          the Moderate Success threshold.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-[#0033A0]" />
                        Minimum Confidence Level
                      </Label>
                      <Skeleton className="h-4 w-56" />
                    </div>
                    <Skeleton className="h-7 w-16 rounded-full" />
                  </div>
                  <Skeleton className="w-full h-2 rounded-full" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <Separator />

                <div className="p-6 bg-gradient-to-br from-[#0033A0]/5 to-[#FCD116]/5 rounded-xl border border-[#0033A0]/20">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <SettingsIcon className="w-4 h-4 text-[#0033A0]" />
                    Current Classification Ranges
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-white rounded-lg border border-green-200 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <p className="font-medium text-green-700">
                          High Success
                        </p>
                      </div>
                      <Skeleton className="h-8 w-32" />
                    </div>
                    <div className="p-4 bg-white rounded-lg border border-[#FCD116]/40 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-[#FCD116]"></div>
                        <p className="font-medium text-yellow-800">
                          Moderate Success
                        </p>
                      </div>
                      <Skeleton className="h-8 w-32" />
                    </div>
                    <div className="p-4 bg-white rounded-lg border border-[#CE1126]/40 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-[#CE1126]"></div>
                        <p className="font-medium text-[#CE1126]">At Risk</p>
                      </div>
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    className="bg-[#0033A0] hover:bg-[#0033A0]/90"
                    disabled
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Threshold Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="profile" className="space-y-6">
          <Card className="border-[#0033A0]/20 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                <User className="w-5 h-5" />
                Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Skeleton className="h-10 w-full mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Skeleton className="h-10 w-full mt-2" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Skeleton className="h-10 w-full mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="position">Position</Label>
                    <Skeleton className="h-10 w-full mt-2" />
                  </div>
                </div>
              </div>
              <Separator />
              <div className="flex justify-end">
                <Button className="bg-[#0033A0] hover:bg-[#0033A0]/90" disabled>
                  <Save className="w-4 h-4 mr-2" />
                  Save Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-6">
          <Card className="border-[#0033A0]/20 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                <Lock className="w-5 h-5" />
                Change Password
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="max-w-md space-y-4">
                <div>
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input
                    id="current-password"
                    type="password"
                    disabled
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    disabled
                    placeholder="••••••••"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Password must be at least 8 characters long
                  </p>
                </div>
                <div>
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    disabled
                    placeholder="••••••••"
                  />
                </div>
                <Button
                  className="w-full bg-[#0033A0] hover:bg-[#0033A0]/90"
                  disabled
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Change Password
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#0033A0]/20 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                <Shield className="w-5 h-5" />
                Session Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Session Timeout</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically log out after inactivity
                  </p>
                </div>
                <Skeleton className="h-10 w-32" />
              </div>

              <div className="p-4 bg-[#FCD116]/10 rounded-lg border border-[#FCD116]/40">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#FCD116]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-[#FCD116]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-yellow-800">
                      Security Notice
                    </p>
                    <Skeleton className="h-4 w-full mt-2" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
