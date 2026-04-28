"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { UserRound, CheckCircle2 } from "lucide-react";

export function AccountForm() {
  const supabase = createClient();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [initialName, setInitialName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (user) {
        setEmail(user.email || "");
        setName(user.user_metadata?.full_name || "");
        setInitialName(user.user_metadata?.full_name || "");
      }
    };
    getUser();
  }, []);

  const isDirty = name !== initialName;

  const handleUpdate = async () => {
    if (!isDirty) return;
    setLoading(true);

    await supabase.auth.updateUser({ data: { full_name: name } });

    setInitialName(name);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
    setLoading(false);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-6">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200">
          <UserRound className="w-4 h-4 text-gray-500" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-gray-800">Account</h2>
          <p className="text-xs text-gray-400">Manage your profile details</p>
        </div>
      </div>

      <div className="h-px bg-gray-100 mb-6" />

      {/* Fields */}
      <div className="space-y-4 mb-6">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-widest">
            Full Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-150"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-widest">
            Email
          </label>
          <input
            value={email}
            disabled
            className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-100 rounded-xl text-gray-400 cursor-not-allowed select-none"
          />
          <p className="text-[11px] text-gray-400">Email cannot be changed</p>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={handleUpdate}
        disabled={!isDirty || loading}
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
            Saving…
          </span>
        ) : success ? (
          <span className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Saved successfully
          </span>
        ) : (
          "Save Changes"
        )}
      </button>
    </div>
  );
}
