import { Zap, Target, MessageCircle, Clock, Shield, RefreshCw } from "lucide-react";

export function Features() {
  const features = [
    { icon: Zap,           title: "One-click refine",      desc: "Get a polished reply without prompt engineering."    },
    { icon: Target,        title: "Intent-based replies",  desc: "Tell it what you want to say. It handles the rest."  },
    { icon: MessageCircle, title: "Natural, human tone",   desc: "Doesn't sound robotic. Reads like you wrote it."     },
    { icon: Clock,         title: "Works in seconds",      desc: "No setup, no configuration. Just open and reply."    },
    { icon: Shield,        title: "Privacy first",         desc: "We don't store your emails or inputs. Ever."         },
    { icon: RefreshCw,     title: "Rewrite anytime",       desc: "Not happy with it? Regenerate with one click."       },
  ];

  return (
    <section id="features" className="bg-white py-28 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">Why WiseReply</span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4">
            Everything you need to reply faster.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group rounded-2xl border border-gray-200 bg-white p-7 min-h-[160px] flex flex-col hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-xl bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center mb-5 transition-colors duration-200">
                  <Icon className="size-4 text-gray-500 group-hover:text-gray-800 transition-colors duration-200" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Differentiation() {
  return (
    <section className="bg-neutral-900 py-28 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest">The difference</span>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white mt-4 mb-10 leading-tight">
          Made for replies. Not for prompting.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-7 min-h-[140px] flex flex-col justify-between">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Other tools</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Make you write long prompts. Think more. Configure more. Still get generic results.
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-7 min-h-[140px] flex flex-col justify-between">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">WiseReply</p>
            <p className="text-white text-sm leading-relaxed">
              You type what you mean. We handle the rest. Less thinking. Better replies. Faster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SocialProof() {
  const testimonials = [
    {
      quote: "I used to spend 10 minutes on every email. Now I'm done in under a minute. It actually sounds like me.",
      name: "Priya S.",
      role: "Freelance Designer",
      avatar: "PS",
    },
    {
      quote: "The intent-based replies are brilliant. I just pick 'not interested' and I get a polite, professional response instantly.",
      name: "Marcus T.",
      role: "Sales Consultant",
      avatar: "MT",
    },
    {
      quote: "Simple tool, big impact. My response rate went up because I'm actually replying now instead of procrastinating.",
      name: "Leila R.",
      role: "Indie Founder",
      avatar: "LR",
    },
  ];

  return (
    <section className="bg-gray-50 py-28 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">Real people</span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4">
            People are already saving time.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-gray-200 bg-white p-7 min-h-[200px] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div>
                <div className="flex gap-0.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">"{t.quote}"</p>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">{t.name}</p>
                  <p className="text-[11px] text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}