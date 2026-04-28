import axios from "axios";
import { buildPrompt } from "./prompt";

export async function generateReply({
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
  const prompt = buildPrompt({ input, tone, intent, mode, language });

  const systemPrompt =
    language === "Multilingual"
      ? `You are a real person writing a reply — not an AI assistant, not a chatbot.

You write the way people actually write: direct, natural, occasionally imperfect.
You never use corporate filler, AI phrases, or templated language.
You get to the point. You match the energy of the conversation.
You detect the language of the input and reply in that exact same language.
You produce one reply. Nothing else.`
      : `You are a real person writing a reply — not an AI assistant, not a chatbot.

You write the way people actually write: direct, natural, occasionally imperfect.
You never use corporate filler, AI phrases, or templated language.
You get to the point. You match the energy of the conversation.
You always write in English regardless of the input language.
You produce one reply. Nothing else.`;

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user",   content: prompt       },
        ],
        temperature: 0.85,
        max_tokens: 350,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error("Groq error:", error);
    throw new Error("Failed to generate reply");
  }
}