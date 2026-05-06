import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  TabsContent,
} from "@/components/ui";
import { UserProfile } from "@/types/auth";
import { SettingsProfile } from "@/types/settings";
import { User, Save, Edit, X } from "lucide-react";
import { useState } from "react";

interface ProfileTabProps {
  userProfile: UserProfile;
  handleSaveProfile: (
    profile: SettingsProfile
  ) => Promise<SettingsProfile | null>;
  isPending: boolean;
}

export function ProfileTab({
  userProfile,
  handleSaveProfile,
  isPending,
}: ProfileTabProps) {
  const [profile, setProfile] = useState(userProfile);
  const [isEditing, setIsEditing] = useState(false);

  function FormatStr(str: string): string {
    return str.replace(/\b\w/g, (char) => char.toUpperCase());
  }

  return (
    <div id="settings-profile-tab">
      <TabsContent value="profile" className="space-y-6">
        <Card className="min-h-100 border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-primary">
              <User className="w-5 h-5" />
              Profile Information
            </CardTitle>
            <Button
              id="prof-edit-btn"
              variant="ghost"
              size="icon"
              onClick={() => setIsEditing(true)}
              className={`cursor-pointer text-primary transition-opacity duration-200 ${
                isEditing ? "invisible" : "visible"
              }`}
            >
              <Edit className="w-5 h-5" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-10">
                <div>
                  <Label className="mb-4" htmlFor="name">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    value={profile.name ?? ""}
                    maxLength={50}
                    readOnly={!isEditing || isPending}
                    onChange={(e) => {
                      if (!isEditing || isPending) {
                        return;
                      }

                      setProfile({
                        ...profile,
                        name: FormatStr(e.target.value),
                      });
                    }}
                  />
                  <div className="flex justify-end">
                    <span
                      className={`text-xs transition-opacity ${
                        isEditing ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {profile.name?.length ?? 0}/50
                    </span>
                  </div>
                </div>
                <div>
                  <Label className="mb-4" htmlFor="email">
                    Email Address{" "}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    disabled
                  />
                </div>
              </div>
              <div className="space-y-10">
                <div>
                  <Label className="mb-4" htmlFor="department">
                    Office
                  </Label>
                  <Input
                    id="department"
                    value={profile.office ?? ""}
                    maxLength={30}
                    readOnly={!isEditing || isPending}
                    onChange={(e) => {
                      if (!isEditing || isPending) {
                        return;
                      }

                      setProfile({
                        ...profile,
                        office: FormatStr(e.target.value),
                      });
                    }}
                  />
                  <div className="flex justify-end">
                    <span
                      className={`text-xs transition-opacity ${
                        isEditing ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {profile.office?.length ?? 0}/30
                    </span>
                  </div>
                </div>
                <div>
                  <Label className="mb-4" htmlFor="position">
                    Position
                  </Label>
                  <Input
                    id="position"
                    value={profile.position ?? ""}
                    maxLength={30}
                    readOnly={!isEditing || isPending}
                    onChange={(e) => {
                      if (!isEditing || isPending) {
                        return;
                      }

                      setProfile({
                        ...profile,
                        position: FormatStr(e.target.value),
                      });
                    }}
                  />
                  <div className="flex justify-end">
                    <span
                      className={`text-xs transition-opacity ${
                        isEditing ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {profile.position?.length ?? 0}/30
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {isEditing && (
              <div className="flex justify-end gap-4 mt-10">
                <Button
                  type="button"
                  onClick={() => {
                    setProfile(userProfile);
                    setIsEditing(false);
                  }}
                  disabled={isPending}
                  className="bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={async () => {
                    const savedProfile = await handleSaveProfile(profile);

                    if (savedProfile) {
                      setProfile(savedProfile);
                      setIsEditing(false);
                    }
                  }}
                  disabled={isPending}
                  className="cursor-pointer bg-primary hover:bg-primary/90"
                >
                  <Save className="w-4 h-4" />
                  {isPending ? "Saving..." : "Save Profile"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </div>
  );
}
