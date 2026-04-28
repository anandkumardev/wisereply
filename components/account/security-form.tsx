"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Eye, EyeOff, KeyRound, CheckCircle2 } from "lucide-react";

export function SecurityForm() {
  const supabase = createClient();

  const [password, setPassword] = useState("");
  const [provider, setProvider] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (user) setProvider(user.app_metadata?.provider || "email");
    };
    getUser();
  }, []);

  if (provider === "google") return null;

  // Strength calculation
  const strength = (() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = [
    "",
    "bg-red-400",
    "bg-amber-400",
    "bg-blue-400",
    "bg-emerald-400",
  ][strength];
  const strengthText = [
    "",
    "text-red-500",
    "text-amber-500",
    "text-blue-500",
    "text-emerald-500",
  ][strength];

  const handleChangePassword = async () => {
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
      setPassword("");
      setTimeout(() => setSuccess(false), 3000);
    }

    setLoading(false);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-6">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200">
          <KeyRound className="w-4 h-4 text-gray-500" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-gray-800">Security</h2>
          <p className="text-xs text-gray-400">Update your account password</p>
        </div>
      </div>

      <div className="h-px bg-gray-100 mb-6" />

      {/* Input */}
      <div className="space-y-1.5 mb-4">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-widest">
          New Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter new password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            className="w-full px-4 py-2.5 pr-10 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-150"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Strength meter */}
        {password && (
          <div className="pt-1 space-y-1.5">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    i <= strength ? strengthColor : "bg-gray-100"
                  }`}
                />
              ))}
            </div>
            <p className={`text-[11px] font-medium ${strengthText}`}>
              {strengthLabel}
            </p>
          </div>
        )}

        {/* Error */}
        {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
      </div>

      {/* Button */}
      <button
        onClick={handleChangePassword}
        disabled={!password || loading || success}
        className={`w-full py-2.5 text-sm font-semibold rounded-xl cursor-pointer transition-all duration-200
    disabled:opacity-40 disabled:cursor-not-allowed shadow-sm
    ${
      success
        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
        : "bg-neutral-900 text-white hover:bg-gray-700"
    }
  `}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Updating…
          </span>
        ) : success ? (
          <span className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Password updated
          </span>
        ) : (
          "Update Password"
        )}
      </button>
    </div>
  );
}
