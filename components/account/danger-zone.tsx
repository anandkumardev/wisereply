"use client";

import { useState } from "react";
import { TriangleAlert } from "lucide-react";

export function DangerZone() {
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const isReady = confirm === "DELETE";

  const handleDelete = async () => {
    if (!isReady) return;
    setLoading(true);
    await fetch("/api/delete-account", { method: "POST" });
    window.location.href = "/";
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-red-100 bg-white p-6 shadow-sm">

      {/* Subtle glow */}
      <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-red-50 blur-3xl" />

      {/* Header */}
      <div className="relative flex items-start gap-3 mb-6">
        <div className="flex-shrink-0 mt-0.5 flex items-center justify-center w-8 h-8 rounded-lg bg-red-50 border border-red-100">
          <TriangleAlert className="w-4 h-4 text-red-500" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-red-600 tracking-wide uppercase">
            Danger Zone
          </h2>
          <p className="text-[13px] text-gray-500 mt-1 leading-relaxed">
            Your account, data, and all saved replies will be permanently erased.
            This action is <span className="text-red-500 font-medium">irreversible</span>.
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-red-100 to-transparent mb-6" />

      {/* Input */}
      <div className="mb-4">
        <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-widest mb-2">
          Type <span className="text-red-500 font-bold">DELETE</span> to confirm
        </label>
        <input
          placeholder="DELETE"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value.toUpperCase())}
          className="w-full px-4 py-2.5 text-sm font-mono bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-300 focus:outline-none focus:border-red-300 focus:ring-2 focus:ring-red-100 transition-all duration-200"
        />
      </div>

      {/* Button */}
      <button
        onClick={handleDelete}
        disabled={!isReady || loading}
        className="relative w-full py-2.5 text-sm font-semibold rounded-xl cursor-pointer transition-all duration-200
          disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400
          enabled:bg-red-600 enabled:text-white enabled:hover:bg-red-700 enabled:shadow-md enabled:shadow-red-200"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            Deleting…
          </span>
        ) : (
          "Delete Account"
        )}
      </button>
    </div>
  );
}