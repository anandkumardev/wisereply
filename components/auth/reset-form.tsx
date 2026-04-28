"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { ResetSuccess } from "@/components/auth/reset-success";
import { Eye, EyeOff, Check } from "lucide-react";
import { useToast } from "@/components/ui/toast";


// ── same as AuthForm ──
const inputClass =
  "w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/8 focus:bg-white focus:border-gray-300 transition-all duration-200";

const labelClass =
  "block text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5";

const rules = [
  { label: "8+ characters", test: (p: string) => p.length >= 8 },
  { label: "Uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Number", test: (p: string) => /[0-9]/.test(p) },
  { label: "Special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

const strengthMeta = [
  { label: "", color: "", bar: "" },
  { label: "Weak", color: "text-red-400", bar: "bg-red-400" },
  { label: "Fair", color: "text-orange-400", bar: "bg-orange-400" },
  { label: "Good", color: "text-amber-500", bar: "bg-amber-400" },
  { label: "Strong", color: "text-emerald-500", bar: "bg-emerald-400" },
];

function StrengthMeter({ password }: { password: string }) {
  const passed = rules.filter((r) => r.test(password)).length;
  const meta = strengthMeta[passed];

  return (
    <div className="mt-3 space-y-2.5">
      <div className="flex items-center gap-2">
        <div className="flex flex-1 gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                i < passed ? meta.bar : "bg-gray-100"
              }`}
            />
          ))}
        </div>
        {passed > 0 && (
          <span
            className={`text-[11px] font-semibold w-10 text-right ${meta.color} transition-colors duration-200`}
          >
            {meta.label}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1">
        {rules.map((rule) => {
          const ok = rule.test(password);
          return (
            <span
              key={rule.label}
              className={`flex items-center gap-1.5 text-[11px] transition-colors duration-200 ${
                ok ? "text-emerald-500" : "text-gray-300"
              }`}
            >
              <Check
                className={`w-3 h-3 flex-shrink-0 transition-all duration-200 ${ok ? "opacity-100" : "opacity-40"}`}
              />
              {rule.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function ResetPassword() {
  const supabase = createClient();
  const router = useRouter();

  // ── original state, untouched ──
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  // ── ui-only state ──
  const [showPassword, setShowPassword] = useState(false);

const { error: toastError } = useToast();
  
  useEffect(() => {
    const init = async () => {
      // convert token → session
      await supabase.auth.exchangeCodeForSession(window.location.href);

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/login");
      } else {
        setAllowed(true);
      }

      setLoading(false);
    };

    init();
  }, [router, supabase]);

  const handleReset = async () => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      toastError(error.message);
    } else {
      await supabase.auth.signOut();
      setSuccess(true);
    }
  };

  // ── loading ──
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-200 border-t-gray-400 animate-spin" />
          Checking access…
        </div>
      </div>
    );
  }

  // ── blocked ──
  if (!allowed) return null;

  // ── success ──
  if (success) return <ResetSuccess />;

  // ── form ──
  return (
    <div className="px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
        <div className="mb-6">
          <h1 className="text-lg font-semibold text-gray-900">
            Set new password
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Choose a strong password for your account.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className={labelClass}>New Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {password && <StrengthMeter password={password} />}
          </div>

          <button
            onClick={handleReset}
            disabled={!password}
            className="w-full py-2.5 text-sm font-semibold rounded-xl bg-gray-900 text-white hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.99] transition-all duration-150 shadow-sm mt-6!"
          >
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
}
