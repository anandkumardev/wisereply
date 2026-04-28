import { LegalLayout } from "@/components/layout/legal-layout";

export const metadata = {
  title: "Privacy",
};

const sections = [
  {
    title: "What we collect",
    content:
      "When you create an account, we collect your email address and name. We do not collect, store, or log the emails or messages you paste into WiseReply. Your input is sent to our AI provider to generate a reply and is not retained after that.",
  },
  {
    title: "How we use your data",
    content:
      "Your email is used to manage your account and send essential communications like password resets. We do not use your data for advertising, and we do not sell it to anyone.",
  },
  {
    title: "AI and your inputs",
    content:
      "Text you enter to generate replies is processed by our AI provider in real time. It is not stored on our servers or used to train any model. Once a reply is generated, the input is discarded.",
  },
  {
    title: "Saved replies",
    content:
      "If you choose to save a reply, only the generated output is stored, not your original input. You can delete saved replies at any time from your account.",
  },
  {
    title: "Cookies",
    content:
      "We use cookies only for authentication (to keep you logged in). We do not use tracking or analytics cookies.",
  },
  {
    title: "Third-party services",
    content:
      "We use Supabase for authentication and data storage, Paddle for payments, and Groq for AI generation. Each provider has their own privacy policy. We share only the minimum data necessary with each.",
  },
  {
    title: "Data retention",
    content:
      "Your account data is retained for as long as your account is active. If you delete your account, all associated data is permanently removed within minutes.",
  },
  {
    title: "Your rights",
    content:
      "You can request a copy of your data, ask us to delete it, or update it at any time by contacting us. If you are in the EU, you have additional rights under GDPR.",
  },
  {
    title: "Contact",
    content:
      "If you have any questions about this policy, email us at support@wisereply.site.",
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout activePage="privacy">
      <div className="mb-12">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">
          Legal
        </p>
        <h1 className="text-3xl font-semibold text-gray-900 mb-3">
          Privacy Policy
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
          We built WiseReply with privacy in mind. This page explains what we
          collect, why, and how we protect it. No legal jargon.
        </p>
      </div>

      <div className="h-px bg-gray-100 mb-12" />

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
    </LegalLayout>
  );
}
