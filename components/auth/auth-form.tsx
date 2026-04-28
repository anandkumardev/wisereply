"use client";

import { useRouter, usePathname } from "next/navigation";
import {
  signIn,
  signUp,
  signInWithGoogle,
  resetPassword,
} from "@/lib/supabase/actions";
import {
  ChevronLeft,
  Eye,
  EyeOff,
  CheckCircle2,
  Check,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const inputClass = (hasError?: boolean) =>
  `w-full px-4 py-2.5 text-sm bg-gray-50 border rounded-xl text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 ${
    hasError
      ? "border-red-300 focus:ring-red-100 focus:border-red-400"
      : "border-gray-200 focus:ring-gray-900/8 focus:border-gray-300"
  }`;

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

// Friendly error messages
function friendlyError(msg: string): string {
  const m = msg.toLowerCase();
  if (
    m.includes("invalid login") ||
    m.includes("invalid credentials") ||
    m.includes("email not confirmed")
  )
    return "Incorrect email or password. Please try again.";
  if (m.includes("user already registered") || m.includes("already exists"))
    return "An account with this email already exists.";
  if (m.includes("password") && m.includes("short"))
    return "Password is too short. Use at least 6 characters.";
  if (m.includes("email") && m.includes("invalid"))
    return "Please enter a valid email address.";
  if (m.includes("rate limit") || m.includes("too many"))
    return "Too many attempts. Please wait a moment and try again.";
  return msg;
}

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();

  const [showForgot, setShowForgot] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  const isSignup = mode === "signup";
  const switchMode = () => {
    setFormError("");
    router.push(isSignup ? "login" : "signup");
  };

  const handleReset = async () => {
    setResetLoading(true);
    setResetError("");
    const res = await resetPassword(email);
    if (res?.error) setResetError(res.error);
    else setResetSent(true);
    setResetLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");
    setFormLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = isSignup ? await signUp(formData) : await signIn(formData);

    if (res?.error) {
      setFormError(friendlyError(res.error));
    }

    setFormLoading(false);
  };

  // ── FORGOT PASSWORD ──
  if (showForgot) {
    return (
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
        {resetSent ? (
          <div className="flex flex-col items-center text-center py-6 gap-3">
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Check your inbox
              </p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                We sent a reset link to{" "}
                <span className="text-gray-600 font-medium">{email}</span>
              </p>
            </div>
            <button
              onClick={() => {
                setShowForgot(false);
                setResetSent(false);
                setEmail("");
              }}
              className="mt-1 text-xs text-gray-400 hover:text-gray-700 flex items-center gap-1 cursor-pointer transition"
            >
              <ChevronLeft className="w-3 h-3" /> Back to login
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h1 className="text-lg font-semibold text-gray-900">
                Reset your password
              </h1>
              <p className="text-xs text-gray-400 mt-1">
                We'll email you a link to get back in.
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Email address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setResetError("");
                  }}
                  className={inputClass(!!resetError)}
                />
                {resetError && (
                  <p className="text-xs text-red-500 mt-1.5">{resetError}</p>
                )}
              </div>
              <button
                onClick={handleReset}
                disabled={!email || resetLoading}
                className="w-full py-2.5 text-sm font-semibold rounded-xl bg-neutral-900 text-white hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 shadow-sm cursor-pointer"
              >
                {resetLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Sending…
                  </span>
                ) : (
                  "Send Reset Link"
                )}
              </button>
              <button
                onClick={() => setShowForgot(false)}
                className="flex items-center justify-center gap-1 w-full text-xs text-gray-400 hover:text-gray-700 cursor-pointer transition"
              >
                <ChevronLeft className="w-3 h-3" /> Back to login
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  // ── MAIN FORM ──
  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-lg font-semibold text-gray-900">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          {isSignup ? "Start using WiseReply for free" : "Log in to continue"}
        </p>
      </div>

      {/* Google */}
      <button
        type="button"
        onClick={async () => {
          const url = await signInWithGoogle();
          window.location.href = url;
        }}
        className="flex items-center justify-center gap-2.5 w-full py-2.5 text-sm font-medium border border-gray-200 rounded-xl bg-white hover:bg-gray-50 active:scale-[0.99] transition-all duration-150 mb-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] cursor-pointer"
      >
        <Image
          src="/google.png"
          alt="Google"
          width={16}
          height={16}
          className="object-contain"
        />
        Continue with Google
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-gray-100" />
        <span className="text-[10px] text-gray-300 font-semibold uppercase tracking-widest">
          or
        </span>
        <div className="flex-1 h-px bg-gray-100" />
      </div>

      {/* Form-level error banner */}
      {formError && (
        <div className="flex items-start gap-2.5 px-3.5 py-3 mb-4 rounded-xl bg-red-50 border border-red-100">
          <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-red-600 leading-relaxed">{formError}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignup && (
          <div>
            <label className={labelClass}>Full name</label>
            <input
              name="name"
              type="text"
              placeholder="Your name"
              required
              className={inputClass()}
              onChange={() => setFormError("")}
            />
          </div>
        )}

        <div>
          <label className={labelClass}>Email</label>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            className={inputClass(!!formError)}
            onChange={() => setFormError("")}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className={labelClass.replace(" mb-1.5", "")}>
              Password
            </label>
            {!isSignup && (
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-[11px] text-gray-400 hover:text-gray-700 cursor-pointer transition"
              >
                Forgot password?
              </button>
            )}
          </div>
          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              value={isSignup ? password : undefined}
              onChange={
                isSignup
                  ? (e) => {
                      setPassword(e.target.value);
                      setFormError("");
                    }
                  : () => setFormError("")
              }
              className={`${inputClass(!!formError)} pr-10`}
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

          {isSignup && password && <StrengthMeter password={password} />}
        </div>

        <button
          type="submit"
          disabled={formLoading}
          className="w-full py-2.5 text-sm font-semibold rounded-xl bg-neutral-900 text-white cursor-pointer hover:bg-gray-700 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] transition-all duration-150 shadow-sm mt-6!"
        >
          {formLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              {isSignup ? "Creating account…" : "Signing in…"}
            </span>
          ) : isSignup ? (
            "Create Account"
          ) : (
            "Log In"
          )}
        </button>
      </form>

      {/* Footer */}
      <p className="text-center text-sm text-gray-400 mt-5">
        {isSignup ? "Already have an account? " : "Don't have an account? "}
        <button
          onClick={switchMode}
          className="text-gray-800 text-sm font-medium hover:underline cursor-pointer transition"
        >
          {isSignup ? "Log in" : "Sign up"}
        </button>
      </p>
    </div>
  );
}
