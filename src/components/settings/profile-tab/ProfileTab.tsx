import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Separator,
  TabsContent,
} from "@/components/ui";
import { UserProfile } from "@/types/auth";
import { User, Save } from "lucide-react";

interface ProfileTabProps {
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  handleSaveProfile: () => void;
}

export function ProfileTab({
  userProfile,
  setUserProfile,
  handleSaveProfile,
}: ProfileTabProps) {
  return (
    <div>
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
                  <Input
                    id="name"
                    value={userProfile.name ?? ""}
                    onChange={(e) =>
                      setUserProfile({ ...userProfile, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userProfile.email}
                    onChange={(e) =>
                      setUserProfile({ ...userProfile, email: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    value={userProfile.department ?? ""}
                    onChange={(e) =>
                      setUserProfile({
                        ...userProfile,
                        department: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    value={userProfile.position ?? ""}
                    onChange={(e) =>
                      setUserProfile({
                        ...userProfile,
                        position: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
            <Separator />
            <div className="flex justify-end">
              <Button
                onClick={handleSaveProfile}
                className="bg-[#0033A0] hover:bg-[#0033A0]/90"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Profile
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </div>
  );
}
