import { Outfit } from "next/font/google";
import { PaddleProvider } from "@/components/providers/paddle-provider";
import { ToastProvider } from "@/components/ui/toast";
import { GoogleAnalytics } from "@next/third-parties/google";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
});

import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://wisereply.site"),

  title: {
    default: "WiseReply – Write better replies faster",
    template: "%s - WiseReply",
  },
  description:
    "Turn rough thoughts into clean, professional replies instantly.",

  keywords: [
    "email reply tool",
    "write better emails",
    "professional email replies",
    "email response assistant",
    "AI email assistant",
    "improve email writing",
    "email reply generator",
    "business email writing",
    "reply to emails faster",
    "improve email tone",
  ],

  openGraph: {
    title: "WiseReply",
    description: "Write better replies faster. Improve tone and clarity.",
    url: "/",
    siteName: "WiseReply",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} font-sans`}>
        <PaddleProvider>
          <ToastProvider>{children}</ToastProvider>
        </PaddleProvider>
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
    </html>
  );
}
