import { UserManual } from "@/components/user-manual/UserManual";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Manual | DOST VI DSS",
  description: "User manual and documentation for the DOST VI DSS platform.",
};

export default function UserManualPage() {
  return <UserManual />;
}
