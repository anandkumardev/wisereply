import { ReplyCard } from "@/components/dashboard/reply-card";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="flex w-full items-center justify-center space-y-6">
      <ReplyCard />
    </div>
  );
}
