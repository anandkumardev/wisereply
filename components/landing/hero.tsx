import { Sparkles, Lock } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white  pt-40">

      {/* Subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f3f4f6 1px, transparent 1px), linear-gradient(to bottom, #f3f4f6 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gray-100 blur-3xl opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 leading-[1.1] tracking-tight mb-6">
          Turn rough thoughts into{" "}
          <span className="relative">
            <span className="relative z-10">clean replies.</span>
            <span className="absolute bottom-1 left-0 right-0 h-3 bg-gray-100 -z-10 rounded" />
          </span>{" "}
          Instantly.
        </h1>

        {/* Subtext */}
        <p className="text-lg text-gray-500 leading-relaxed mb-10 max-w-xl mx-auto">
          Stop overthinking what to write. Type your message or paste an email.
          WiseReply makes it clear, natural, and ready to send.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
          <a
            href="/signup"
            className="flex items-center gap-2 bg-neutral-900 text-white font-semibold px-6 py-3 rounded-xl  hover:scale-105 transition-all duration-100 shadow-sm text-sm w-full sm:w-auto justify-center"
          >
            <Sparkles className="size-4" />
            write your reply
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-gray-500 hover:text-gray-900 transition px-4 py-3"
          >
            See how it works →
          </a>
        </div>

        {/* Trust line */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
          <Lock className="size-3" />
          No emails stored. Privacy first.
        </div>

        {/* Demo card */}
        <div className="mt-14 bg-white border border-gray-200 rounded-2xl shadow-xl shadow-gray-100 p-7 text-left max-w-lg mx-auto">
          <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">You type</div>
          <p className="text-sm text-gray-500 bg-gray-50 rounded-xl px-4 py-3.5 border border-gray-100 font-mono">
            not interested right now, maybe later
          </p>
          <div className="flex items-center gap-2 my-5">
            <div className="flex-1 h-px bg-gray-100" />
            <div className="flex items-center gap-1.5 text-[11px] text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full">
              <Sparkles className="size-3" />
              WiseReply
            </div>
            <div className="flex-1 h-px bg-gray-100" />
          </div>
          <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">You send</div>
          <p className="text-sm bg-neutral-900 text-white rounded-xl px-4 py-4 border border-neutral-800 leading-relaxed">
            Thanks for reaching out. This isn't the right fit at the moment, but I'll keep you in mind for the future.
          </p>
        </div>
      </div>
    </section>
  );
}