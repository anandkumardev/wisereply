import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Problem, Solution, HowItWorks } from "@/components/landing/sections";
import {
  Features,
  Differentiation,
  SocialProof,
} from "@/components/landing/features";
import { Pricing, FAQ, FinalCTA, Footer } from "@/components/landing/pricing";
import { LanguageSection } from "@/components/landing/language";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="scroll-smooth">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Features />
      <LanguageSection />
      <Differentiation />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
