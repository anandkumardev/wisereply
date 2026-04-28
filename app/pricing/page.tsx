import { createClient } from "@/lib/supabase/server";
import { PricingCards, PricingUser } from "@/components/pricing/pricing-card";
import Link from "next/link";
import { Logo, LogoDark } from "@/components/shared/logo";

export const metadata = {
  title: "Pricing",
};

// ── Navbar (server, no state needed) ──────────────────────────────────
async function PricingNavbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="h-14 border-b border-gray-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-full flex items-center justify-between">
        <Logo />

        {user ? (
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-sm font-medium bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-700 transition"
          >
            Dashboard →
          </Link>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/signup"
              className="text-sm font-medium bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-700 transition"
            >
              Try it free
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

// ── Footer ────────────────────────────────────────────────────────────
function PricingFooter() {
  return (
    <footer className="bg-neutral-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 items-center  gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1.5">
          <LogoDark />
          <p className="text-xs text-gray-500">Write better replies. Faster.</p>
        </div>

        <nav className="flex items-center justify-center gap-5">
          <Link
            href="/pricing"
            className="text-xs text-gray-400 hover:text-gray-200 transition"
          >
            Pricing
          </Link>
          <Link
            href="/privacy"
            className="text-xs text-gray-400 hover:text-gray-200 transition"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="text-xs text-gray-400 hover:text-gray-200 transition"
          >
            Terms
          </Link>
          <Link
            href="/refund"
            className="text-xs text-gray-400 hover:text-gray-200 transition"
          >
            Reund Policy
          </Link>
        </nav>

        <p className="text-xs text-gray-400 text-center sm:text-right">
          © {new Date().getFullYear()} WiseReply.
        </p>
      </div>
    </footer>
  );
}

// ── Page ──────────────────────────────────────────────────────────────
export default async function PricingPage() {
  const supabase = await createClient();

  // get auth user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let pricingUser: PricingUser = { state: "guest" };

  if (user) {
    // ONLY RUN THIS IF USER EXISTS
    const { data: sub } = await supabase
      .from("subscriptions")
      .select("plan, status, current_period_end, price_id")
      .eq("user_id", user.id)
      .maybeSingle();

    const isActivePro =
      sub && sub.plan === "pro" && ["active", "past_due"].includes(sub.status);

    if (isActivePro) {
      pricingUser = {
        state: "pro",
        billing:
          sub.price_id === process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_YEARLY
            ? "yearly"
            : "monthly",
        renewsAt: sub.current_period_end,
      };
    } else {
      pricingUser = { state: "free" };
    }
  }

  const isPro = pricingUser.state === "pro";

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <PricingNavbar />

      <div className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">
            Pricing
          </span>

          {isPro ? (
            <>
              <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4 mb-3">
                You're on Pro. 🎉
              </h1>
              <p className="text-sm text-gray-500 max-w-sm mx-auto">
                You have full access to all features. Enjoy unlimited replies.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4 mb-3">
                Simple pricing.
              </h1>
              <p className="text-sm text-gray-500 max-w-xs mx-auto">
                No hidden fees. No surprises.
              </p>
            </>
          )}
        </div>

        {/* Pricing cards */}
        <PricingCards user={pricingUser} />

        {/* Pro perks — only for non-pro */}
        {!isPro && (
          <div className="mt-20">
            <p className="text-center text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-8">
              Everything in Pro
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  emoji: "⚡",
                  title: "Unlimited replies",
                  desc: "No daily cap. Reply as much as you need.",
                },
                {
                  emoji: "🎯",
                  title: "Intent-based replies",
                  desc: "Pick what you want to say. We handle the rest.",
                },
                {
                  emoji: "💾",
                  title: "Save library",
                  desc: "Save unlimited replies to reuse anytime.",
                },
                {
                  emoji: "🔒",
                  title: "Privacy first",
                  desc: "Your inputs are never stored or used for training.",
                },
                {
                  emoji: "🌍",
                  title: "Multilingual replies",
                  desc: "Write in any language. WiseReply detects and replies in kind.",
                },
                {
                  emoji: "🚀",
                  title: "Priority features",
                  desc: "You get new features before everyone else.",
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="flex items-start gap-3 p-5 rounded-2xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm transition-all duration-200"
                >
                  <span className="text-xl shrink-0">{p.emoji}</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-0.5">
                      {p.title}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {isPro && (
          <div className="mt-10 p-6 rounded-2xl border border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">
                Manage subscription
              </p>
              <p className="text-xs text-gray-500">
                View your plan, billing cycle, and cancel anytime from your
                subscription page.
              </p>
            </div>
            <Link
              href="/subscription"
              className="shrink-0 flex items-center gap-2 text-sm font-medium border border-gray-200 bg-white text-gray-700 px-4 py-2 rounded-xl hover:border-gray-400 hover:text-gray-900 transition"
            >
              Manage subscription →
            </Link>
          </div>
        )}
      </div>

      <PricingFooter />
    </main>
  );
}
