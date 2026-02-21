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
import { SettingsProfile } from "@/types/settings";
import { User, Save } from "lucide-react";
import { useState } from "react";

interface ProfileTabProps {
  userProfile: UserProfile;
  handleSaveProfile: (profie: SettingsProfile) => void;
}

export function ProfileTab({
  userProfile,
  handleSaveProfile,
}: ProfileTabProps) {
  const [profile, setProfile] = useState(userProfile);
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
                    value={profile.name ?? ""}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="email">
                    Email Address{" "}
                    <p className="text-red-700 text-xs">
                      *This field is not editable*
                    </p>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    readOnly
                    className="text-[#0033A0]"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="department">Office</Label>
                  <Input
                    id="department"
                    value={profile.office ?? ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        office: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    value={profile.position ?? ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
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
                onClick={() => {
                  handleSaveProfile(profile);
                }}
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
