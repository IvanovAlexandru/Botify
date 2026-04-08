import { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Systems } from "@/components/Systems";
import { Logic } from "@/components/Logic";
import { CommandCenter } from "@/components/CommandCenter";
import { Console } from "@/components/Console";

export const metadata: Metadata = {
  title: {
    absolute: "Botify.AI | Premium AI Automation & Web Development Agency",
  },
  description: "Botify.AI builds high-performance web architectures and autonomous OpenAI agents to scale your business operations seamlessly.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0D1111] overflow-hidden relative">
      <Hero />
      <Systems />
      <Logic />
      <CommandCenter />
      <Console />
    </main>
  );
}
