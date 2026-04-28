import { LegalLayout } from "@/components/layout/legal-layout";
import { ShieldCheck, Check } from "lucide-react";

export const metadata = {
  title: "Refund Policy",
};

const sections = [
  {
    title: "Refund Policy",
    content:
      "We offer a 7-day money-back guarantee on all Pro plan purchases. If you're not satisfied with WiseReply within 7 days of your purchase, contact us and we'll issue a full refund — no questions asked.",
  },
  {
    title: "Who is eligible",
    content:
      "You are eligible for a refund if you request it within 7 days of your initial purchase or renewal. Refunds apply to both monthly and yearly Pro plans. If you have previously received a refund from us, you may not be eligible for another.",
  },
  {
    title: "How to request a refund",
    content:
      "Email us at support@wisereply.site with the subject line 'Refund Request'. Include the email address you used to sign up. We'll process your refund within 2 business days and you'll receive a confirmation email.",
  },
  {
    title: "What happens after a refund",
    content:
      "Once your refund is processed, your account will revert to the Free plan immediately. You'll still be able to use WiseReply with the free tier limits. The refund will appear on your original payment method within 5–10 business days depending on your bank.",
  },
  {
    title: "Renewals",
    content:
      "The 7-day guarantee applies to each new billing cycle. If you were charged for a renewal and contact us within 7 days of that charge, we'll refund the renewal amount.",
  },
  {
    title: "Exceptions",
    content:
      "We reserve the right to decline refund requests if we detect abuse of this policy, such as repeated purchase and refund cycles. We also cannot issue refunds after the 7-day window has passed.",
  },
  {
    title: "Contact",
    content:
      "Questions about refunds? Email support@wisereply.site. We'll get back to you within 1 business day.",
  },
];

export default function RefundPage() {
  return (
    <LegalLayout activePage="refund">
      <div className="mb-12">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">
          Legal
        </p>
        <h1 className="text-3xl font-semibold text-gray-900 mb-3">
          Refund Policy
        </h1>
        <p className="text-sm text-gray-400">
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
        <p className="text-sm text-gray-500 mt-4 leading-relaxed">
          We want you to love WiseReply. If you don't, we make it easy to get
          your money back.
        </p>
      </div>

      <div className="h-px bg-gray-100 mb-12" />

      {/* Highlight card */}
      <div className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 mb-10">
        {/* Icon */}
        <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
          <ShieldCheck className="size-5 text-emerald-600" />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-emerald-800 mb-0.5">
            7-day money-back guarantee
          </p>
          <p className="text-xs text-emerald-700 leading-relaxed">
            Not happy within 7 days? Email us. We'll refund you in full — no
            forms, no fuss.
          </p>
        </div>
      </div>

      <div className="space-y-10">
        {sections.map((s, i) => (
          <div key={i}>
            <h2 className="text-sm font-semibold text-gray-900 mb-2">
              {s.title}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">{s.content}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 p-6 rounded-2xl border border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-gray-900 mb-1">
            Need a refund?
          </p>
          <p className="text-xs text-gray-500">
            We'll process it within 2 business days.
          </p>
        </div>
        <a
          href="mailto:support@wisereply.site?subject=Refund%20Request"
          className="shrink-0 flex items-center gap-2 text-sm font-medium bg-neutral-900 text-white px-5 py-2.5 rounded-xl hover:bg-neutral-700 transition"
        >
          Email us →
        </a>
      </div>
    </LegalLayout>
  );
}
