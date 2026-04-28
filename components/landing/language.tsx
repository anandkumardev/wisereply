import { Globe, Languages, Check, Sparkles } from "lucide-react";
import Link from "next/link";

// Install: npm install flag-icons
// Add to your global CSS or layout: import 'flag-icons/css/flag-icons.min.css';

const languages = [
  { code: "us", name: "English" },
  { code: "in", name: "Hindi" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "br", name: "Portuguese" },
  { code: "jp", name: "Japanese" },
  { code: "sa", name: "Arabic" },
];

export function LanguageSection() {
  return (
    <section className="bg-white py-28 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">
            Language Mode
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4 mb-4 leading-tight">
            Reply in any language.
          </h2>
          <p className="text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
            Got a message in Hindi? Spanish? Japanese? WiseReply detects the language and replies in kind.
          </p>
        </div>

        {/* Two mode cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">

          {/* English mode */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center">
                <Globe className="size-4 text-gray-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">English Mode</p>
                <p className="text-[11px] text-gray-400">Free · Default</p>
              </div>
            </div>

            <ul className="space-y-2.5 mb-6">
              {[
                "Always replies in English",
                "Works with any input language",
                "Clean, professional output",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-gray-500">
                  <Check className="size-3.5 text-gray-400 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 space-y-3">
              <div>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5">Input</p>
                <p className="text-sm text-gray-500 font-mono">मुझे इस प्रोजेक्ट में दिलचस्पी है, कृपया और जानकारी साझा करें।</p>
              </div>
              <div className="h-px bg-gray-200" />
              <div>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5">Reply</p>
                <p className="text-sm text-gray-700">Thanks for reaching out. I'd be happy to share more details about our pricing and features. Let me know a time that works for you.</p>
              </div>
            </div>
          </div>

          {/* Multilingual mode */}
          <div className="rounded-2xl border border-neutral-900 bg-neutral-900 p-7 shadow-xl relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-violet-500/[0.05] rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-5 relative">
              <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                <Languages className="size-4 text-violet-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-white">Multilingual Mode</p>
                  <div className="flex items-center gap-1 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
                    <Sparkles className="size-2.5 text-amber-400" />
                    <span className="text-[9px] font-bold text-amber-300">Pro</span>
                  </div>
                </div>
                <p className="text-[11px] text-gray-500">Detects and matches language</p>
              </div>
            </div>

            <ul className="space-y-2.5 mb-6 relative">
              {[
                "Detects input language automatically",
                "Replies in the same language",
                "Natural tone in every language",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300">
                  <div className="w-4 h-4 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                    <Check className="size-2.5 text-violet-400" />
                  </div>
                  {f}
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-3 relative">
              <div>
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-1.5">Input</p>
                <p className="text-sm text-gray-400 font-mono">मुझे इस प्रोजेक्ट में दिलचस्पी है, कृपया और जानकारी साझा करें।</p>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-1.5">Reply</p>
                <p className="text-sm text-white">आपकी रुचि के लिए धन्यवाद। मैं आपको इस प्रोजेक्ट की पूरी जानकारी साझा करने में खुशी महसूस करूंगा। क्या हम इस पर आगे चर्चा करने के लिए एक समय तय कर सकते हैं?</p>
              </div>
            </div>
          </div>
        </div>

        {/* Language pills */}
        <div className="text-center">
          <p className="text-xs text-gray-400 mb-5">Supports 50+ languages including</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs text-gray-600 font-medium"
              >
                <span
                  className={`fi fi-${lang.code} rounded-sm`}
                  style={{ width: 16, height: 12, display: "inline-block" }}
                />
                {lang.name}
              </div>
            ))}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs text-gray-400">
              +40 more
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-neutral-900 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-neutral-700 hover:scale-105 transition-all duration-100"
            >
              <Sparkles className="size-3.5" />
              Try Multilingual Reply
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}