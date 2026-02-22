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
  handleSaveProfile: (profile: SettingsProfile) => void;
  isPending: boolean;
}

export function ProfileTab({
  userProfile,
  handleSaveProfile,
  isPending,
}: ProfileTabProps) {
  const [profile, setProfile] = useState(userProfile);
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingOffice, setIsEditingOffice] = useState(false);
  const [isEditingPosition, setIsEditingPosition] = useState(false);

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
                    maxLength={50}
                    onFocus={() => setIsEditingName(true)}
                    onBlur={() => setIsEditingName(false)}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                  <div className="flex justify-end">
                    <span
                      className={`text-xs transition-opacity ${
                        isEditingName ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {profile.name?.length ?? 0}/50
                    </span>
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email Address </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    disabled
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="department">Office</Label>
                  <Input
                    id="department"
                    value={profile.office ?? ""}
                    maxLength={30}
                    onFocus={() => setIsEditingOffice(true)}
                    onBlur={() => setIsEditingOffice(false)}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        office: e.target.value,
                      })
                    }
                  />
                  <div className="flex justify-end">
                    <span
                      className={`text-xs transition-opacity ${
                        isEditingOffice ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {profile.office?.length ?? 0}/30
                    </span>
                  </div>
                </div>
                <div>
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    value={profile.position ?? ""}
                    maxLength={30}
                    onFocus={() => setIsEditingPosition(true)}
                    onBlur={() => setIsEditingPosition(false)}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        position: e.target.value,
                      })
                    }
                  />
                  <div className="flex justify-end">
                    <span
                      className={`text-xs transition-opacity ${
                        isEditingPosition ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {profile.position?.length ?? 0}/30
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <Separator />
            <div className="flex justify-end">
              <Button
                onClick={() => {
                  handleSaveProfile(profile);
                }}
                disabled={isPending}
                className="bg-[#0033A0] hover:bg-[#0033A0]/90"
              >
                <Save className="w-4 h-4 mr-2" />
                {isPending ? "Saving..." : "Save Profile"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </div>
  );
}
