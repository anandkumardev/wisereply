"use client";

import { useState, useEffect, useRef } from "react";
import { ToneSelector } from "./tone-selector";
import { IntentSelector } from "./intent-selector";
import { LanguageSelector } from "./language";
import { ModeToggle } from "./mode-toggle";
import axios from "axios";
import { Sparkles, Copy, Bookmark, RotateCcw, Check, Lock } from "lucide-react";
import { LimitDialog } from "@/components/limit/limit-dialog";
import { useUsage } from "@/context/usage-context";
import { useToast } from "@/components/ui/toast";

function ThinkingDots() {
  return (
    <span className="flex items-center gap-1">
      <span
        className="w-1.5 h-1.5 rounded-full bg-white animate-bounce"
        style={{ animationDelay: "0ms", animationDuration: "600ms" }}
      />
      <span
        className="w-1.5 h-1.5 rounded-full bg-white animate-bounce"
        style={{ animationDelay: "150ms", animationDuration: "600ms" }}
      />
      <span
        className="w-1.5 h-1.5 rounded-full bg-white animate-bounce"
        style={{ animationDelay: "300ms", animationDuration: "600ms" }}
      />
    </span>
  );
}

export function ReplyCard() {
  const [input, setInput] = useState("");
  const [tone, setTone] = useState("Professional");
  const [intent, setIntent] = useState("Auto-detect");
  const [language, setLanguage] = useState<"English" | "Multilingual">(
    "English",
  );
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [mode, setMode] = useState<"email" | "text">("email");
  const [copied, setCopied] = useState(false);
  const [limitType, setLimitType] = useState<"generate" | "save" | null>(null);

  const outputRef = useRef<HTMLDivElement | null>(null);
  const replyRef = useRef<HTMLDivElement | null>(null);

  const { increment, plan, limit, used, isPro } = useUsage();
  const { success, error, info } = useToast();

  // If user downgrades to free while multilingual is selected, reset to English
  useEffect(() => {
    if (!isPro && language === "Multilingual") {
      setLanguage("English");
    }
  }, [isPro]);

  const handleGenerate = async () => {
    if (!input) return;

    if (plan === "free" && used !== null && used >= limit) {
      setLimitType("generate");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("/api/generate", {
        input,
        tone,
        intent,
        mode,
        language,
      });
      setReply(res.data.reply);
      increment();
    } catch (err: any) {
      if (err.response?.status === 403) {
        setLimitType("generate");
      } else {
        error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!reply) return;
    await navigator.clipboard.writeText(reply);
    if (replyRef.current) {
      const range = document.createRange();
      range.selectNodeContents(replyRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setCopied(true);
    success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    setReply(null);
    setSaved(false);
    setSavedId(null);
  };

  const handleSave = async () => {
    if (!reply) return;
    try {
      if (saved && savedId) {
        await axios.delete(`/api/save?id=${savedId}`);
        setSaved(false);
        setSavedId(null);
        info("Reply removed from saved.");
      } else if (!saved) {
        const res = await axios.post("/api/save", {
          generated_text: reply,
          tone,
          intent,
          mode,
        });
        setSaved(true);
        setSavedId(res.data.id);
        success("Reply saved!");
      }
    } catch (err: any) {
      if (err.response?.status === 403) {
        setLimitType("save");
      } else {
        error("Failed to save. Please try again.");
      }
    }
  };

  useEffect(() => {
    if (reply && outputRef.current) {
      setTimeout(() => {
        outputRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [reply]);

  const buttonLabel = mode === "email" ? "Suggest Reply" : "Polish Reply";

  return (
    <div className="w-full md:w-auto max-w-7xl mx-auto space-y-4">
      {!reply && (
        <div className="transition-all duration-300 ease-out">
          <h1 className="text-lg font-semibold text-gray-800">
            {mode === "email" ? "Reply to this email" : "Write your reply"}
          </h1>
          <p className="text-sm text-gray-500">
            {mode === "email"
              ? "Turn client emails into smart replies instantly"
              : "Write rough text and we'll turn it into a clean reply"}
          </p>
          <ModeToggle mode={mode} setMode={setMode} />
        </div>
      )}

      <div className="border border-gray-200 rounded-2xl p-3 transition-all duration-300">
        {/* INPUT STATE */}
        {!reply && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch animate-in fade-in zoom-in-95 duration-300">
            {/* Textarea */}
            <div className="flex">
              <textarea
                placeholder={
                  mode === "email"
                    ? "Paste the client email you want to reply to..."
                    : "Write rough text like: not interested / call tomorrow / need more details..."
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full flex-1 h-full min-h-70 rounded-lg border border-gray-200 p-4 bg-white/60 backdrop-blur-sm text-base leading-relaxed shadow-sm resize-none overflow-y-auto focus:outline-none focus:ring-2 focus:ring-neutral-800/20 transition-all duration-200"
              />
            </div>

            {/* Settings panel */}
            <div className="flex flex-col justify-between space-y-5 border border-gray-200 rounded-xl p-4 sm:p-5 bg-white shadow-sm">
              <div className="space-y-5">
                {/* Language */}
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-2.5">
                    Language
                  </p>
                  <LanguageSelector
                    value={language}
                    onChange={(val) =>
                      setLanguage(val as "English" | "Multilingual")
                    }
                    isPro={isPro}
                  />
                </div>

                {/* Tone */}
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-2.5">
                    Tone
                  </p>
                  <ToneSelector value={tone} onChange={setTone} />
                </div>

                {/* Intent */}
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-2.5">
                    Intent
                  </p>
                  <IntentSelector value={intent} onChange={setIntent} />
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-neutral-900 text-white text-sm py-3 w-full rounded-xl cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-80 disabled:cursor-not-allowed disabled:scale-100"
              >
                {loading ? (
                  <>
                    <ThinkingDots />
                    <span className="ml-1">Thinking</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4" />
                    {buttonLabel}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* OUTPUT STATE */}
        {reply && (
          <div
            ref={outputRef}
            className="max-w-3xl space-y-5 animate-in fade-in zoom-in-95 duration-300"
          >
            <div className="flex items-center justify-between gap-3 flex-nowrap">
              <p className="text-sm font-medium text-gray-800 flex items-center gap-2">
                {mode === "email" ? "Suggested Reply" : "Polished Reply"}
                <Sparkles className="w-4 h-4 text-yellow-500 fill-yellow-500 drop-shadow-xs" />
              </p>
              <div className="flex items-center gap-1 flex-wrap justify-end">
                <span className="px-3 py-1 text-xs rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                  {tone}
                </span>
                <span className="px-3 py-1 text-xs rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                  {intent}
                </span>
              </div>
            </div>

            <div
              ref={replyRef}
              className="bg-gray-50 border border-gray-200 text-gray-800 p-5 rounded-xl whitespace-pre-wrap leading-relaxed"
            >
              {reply}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 cursor-pointer transition"
              >
                {copied ? (
                  <Check className="size-4 text-green-600" />
                ) : (
                  <Copy className="size-4" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 cursor-pointer transition"
              >
                <Bookmark
                  className={`size-4 transition ${saved ? "fill-neutral-800 text-neutral-800" : ""}`}
                />
                {saved ? "Saved" : "Save"}
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-3 py-2 text-sm bg-neutral-900 text-white rounded-lg hover:scale-[1.03] cursor-pointer transition"
              >
                <RotateCcw className="size-4" />
                Rewrite
              </button>
            </div>
          </div>
        )}

        <LimitDialog
          open={!!limitType}
          type={limitType}
          onClose={() => setLimitType(null)}
        />
      </div>

      <div className="flex w-full items-center justify-center gap-1.5">
        <Lock className="size-2.5 text-gray-800" />
        <p className="text-xs text-center text-gray-500">
          we don't store your emails or inputs. only what you save.
        </p>
      </div>
    </div>
  );
}
