import { Hero } from "@/components/Hero";
import { Systems } from "@/components/Systems";
import { Logic } from "@/components/Logic";
import { CommandCenter } from "@/components/CommandCenter";
import { Console } from "@/components/Console";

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
