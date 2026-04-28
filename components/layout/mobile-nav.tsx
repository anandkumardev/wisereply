"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Bookmark, CreditCard, User } from "lucide-react";

const routes = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Saved", href: "/saved", icon: Bookmark },
  { label: "Subscription", href: "/subscription", icon: CreditCard },
  { label: "Account", href: "/account", icon: User },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-2 pb-safe">
      <div className="flex items-center justify-around h-16">
        {routes.map((route) => {
          const Icon = route.icon;
          const isActive = pathname === route.href;

          return (
            <Link
              key={route.href}
              href={route.href}
              className="flex flex-col items-center justify-center gap-1 flex-1 py-2 group"
            >
              <div
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded transition-all duration-150",
                  isActive ? "bg-neutral-900" : "group-active:bg-gray-100",
                )}
              >
                <Icon
                  className={cn(
                    "size-4 transition-colors",
                    isActive ? "text-white" : "text-gray-400",
                  )}
                />
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive ? "text-gray-900" : "text-gray-400",
                )}
              >
                {route.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
