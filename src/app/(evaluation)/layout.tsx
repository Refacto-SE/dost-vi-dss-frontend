import { AppLayoutComponent } from "@/components/app-layout";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppLayoutComponent>{children}</AppLayoutComponent>;
}
