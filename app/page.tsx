import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import Features from "@/components/landing/Features";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F4EF]">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
    </main>
  );
}