import { AppLayout } from "@/components/layout/app-layout";
import { UsageProvider } from "@/context/usage-context";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <UsageProvider>
      <AppLayout>{children}</AppLayout>
    </UsageProvider>
  );
}
