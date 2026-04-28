import { Logo } from "@/components/shared/logo";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 min-h-screen items-center justify-center bg-gray-50 px-4">
      <Logo />
      {children}
    </div>
  );
}
