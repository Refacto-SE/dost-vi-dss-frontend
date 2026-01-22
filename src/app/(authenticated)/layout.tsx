import { AppLayoutComponent } from "@/components/app-layout";

export default function AuthenticatedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppLayoutComponent>{children}</AppLayoutComponent>;
}
