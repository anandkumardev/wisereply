export function buildPrompt({
  input,
  tone,
  intent,
  mode,
  language,
}: {
  input: string;
  tone: string;
  intent: string;
  mode: "email" | "text";
  language: "English" | "Multilingual";
}) {
  const toneMap: Record<string, string> = {
    Professional: "confident and clear, like a senior professional who respects the reader's time",
    Friendly: "warm and approachable, like a colleague you actually like",
    Casual: "relaxed and direct, like a text to someone you know well",
    Direct: "blunt and to the point — no fluff, no filler",
  };

  const intentMap: Record<string, string> = {
    "Auto-detect":
      "Infer the most appropriate response based on the message context",
    Interested: "Express genuine interest without sounding over-eager",
    "Polite Decline":
      "Decline clearly and respectfully without over-explaining",
    "Ask Pricing": "Ask about pricing in a natural, curious way — not salesy",
    "Follow Up": "Follow up naturally without sounding desperate or pushy",
    "Book a Call": "Suggest a call in a low-pressure, easy way",
    "Negotiate Terms":
      "Open a negotiation professionally without being aggressive",
    "Need Info": "Ask for more information clearly and concisely",
  };

  const toneDescription = toneMap[tone] ?? `${tone.toLowerCase()} in feel`;
  const intentDescription = intentMap[intent] ?? intent;

  // ── Language instruction ──────────────────────────────────────────
  const languageInstruction =
    language === "Multilingual"
      ? `LANGUAGE RULE: Detect the language of the input. Write your entire reply in that same language. If the input is in Hindi, reply in Hindi. If Spanish, reply in Spanish. Match exactly — do not translate or switch to English.`
      : `LANGUAGE RULE: Always write your reply in English, regardless of what language the input is in.`;

  // ── Mode instruction ──────────────────────────────────────────────
  const modeInstruction =
    mode === "email"
      ? `You are writing a reply to an email or message you received. Read it carefully. Write a reply that directly addresses what the sender wants — nothing more, nothing less. It should feel like it was written by a real person in a couple of minutes, not a polished AI response.`
      : `You are given rough notes or a messy draft. Turn it into a clean, natural message the person can actually send. Keep the meaning intact. Fix the structure. Make it sound like a real person wrote it. Do not repeat the input back.`;

  return `You write replies that sound like a real human — not an AI, not a template.

Tone: ${toneDescription}
Intent: ${intentDescription}

${modeInstruction}

${languageInstruction}

Hard rules — never break these:
- No "I hope this email finds you well" or anything like it
- No "Thank you for reaching out"
- No "I'd be happy to help"
- No "Please don't hesitate to"
- No "I wanted to follow up"
- No "As per my last email"
- No "Best regards" or sign-offs unless the input clearly has one
- No bullet points or numbered lists
- No em dashes (—) or decorative punctuation
- No opening with "I" as the first word
- No restating what the sender said before answering
- Never sound like you're reading from a script

What good replies do:
- Start mid-thought, like a real person would
- Get to the point fast
- Match the energy of the message
- Use short sentences when the vibe is casual, slightly longer when professional
- Feel like the writer actually read the message

Input:
"${input}"

Write ONLY the reply. No explanation. No label. No preamble. Just the reply itself.`;
}
