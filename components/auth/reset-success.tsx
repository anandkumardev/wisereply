"use client";

import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

export function ResetSuccess() {
  const router = useRouter();

  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 shadow-sm text-center">

      {/* Icon */}
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-50 border border-emerald-100 mx-auto mb-5">
        <CheckCircle2 className="w-6 h-6 text-emerald-500" />
      </div>

      {/* Title */}
      <h1 className="text-lg font-semibold text-gray-900">Password updated</h1>

      {/* Description */}
      <p className="text-xs text-gray-400 mt-2 leading-relaxed">
        Your password has been successfully updated. You can now sign in with your new password.
      </p>

      {/* Button */}
      <button
        onClick={() => router.replace("/login")}
        className="w-full mt-6 py-2.5 text-sm font-semibold rounded-xl bg-neutral-900 text-white hover:bg-gray-700 active:scale-[0.99] transition-all duration-150 shadow-sm cursor-pointer"
      >
        Go to Login
      </button>
    </div>
  );
}