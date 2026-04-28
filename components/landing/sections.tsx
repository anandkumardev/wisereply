export function Problem() {
  return (
    <section className="bg-neutral-900 py-28 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest">Sound familiar?</span>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white mt-4 mb-8 leading-tight">
          Writing replies shouldn't take this much effort.
        </h2>
        <div className="space-y-4 text-gray-400 text-base leading-relaxed max-w-xl mx-auto">
          <p>You overthink simple replies.</p>
          <p>You rewrite the same message again and again.</p>
          <p>You want to sound professional. But you also want to be quick.</p>
        </div>
        <div className="mt-10 inline-block px-5 py-3 rounded-xl bg-white/5 border border-white/10">
          <p className="text-white font-semibold text-lg">WiseReply fixes that.</p>
        </div>
      </div>
    </section>
  );
}

export function Solution() {
  return (
    <section className="bg-white py-28 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">The fix</span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4 leading-tight">
            Just say what you mean. We'll make it better.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Before */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 min-h-[220px] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-[10px] text-gray-500 font-bold">✍</span>
                </div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">You write</span>
              </div>
              <p className="text-xl font-mono text-gray-500 leading-relaxed">
                "not interested right now"
              </p>
            </div>
            <p className="text-xs text-gray-400 mt-6">Rough. Vague. Could come off wrong.</p>
          </div>

          {/* After */}
          <div className="rounded-2xl border border-neutral-900 bg-neutral-900 p-8 min-h-[220px] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-[10px]">✨</span>
                </div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">We turn it into</span>
              </div>
              <p className="text-base text-white leading-relaxed">
                "Thanks for reaching out. This isn't a fit right now, but I'll keep you in mind."
              </p>
            </div>
            <p className="text-xs text-gray-500 mt-6">Clear. Professional. Human.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Paste or write your message",
      desc: "Drop in a client email or just type what you want to say.",
    },
    {
      num: "02",
      title: "Pick your intent",
      desc: "Not interested? Need more info? Want to book a call? Just pick one.",
    },
    {
      num: "03",
      title: "Get a reply you can send",
      desc: "Clean, natural, professional. One click to copy.",
    },
  ];

  return (
    <section id="how-it-works" className="bg-gray-50 py-28 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">The process</span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4">Simple. Three steps.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm min-h-[160px] flex flex-col">
              <span className="text-5xl font-bold text-gray-100 leading-none mb-4">{step.num}</span>
              <h3 className="text-base font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}