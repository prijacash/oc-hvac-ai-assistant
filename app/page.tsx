import { ChatPanel } from "@/components/chat-panel";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { ImpactSection } from "@/components/impact-section";
import { ProblemSection } from "@/components/problem-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProblemSection />
        <section id="demo" aria-labelledby="demo-heading" className="scroll-mt-24 border-b border-white/10 bg-[#07080d] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="demo-heading" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Try it on a fictional shop
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-ink">
              Orange County HVAC Techs is not a real contractor. Ask what a
              weekday diagnostic costs, whether Irvine is on the route, or how
              to book a tune-up. The panel on the right shows the passage that
              answer came from.
            </p>
          </div>
          <div className="mt-8">
            <ChatPanel />
          </div>
        </section>
        <HowItWorks />
        <ImpactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
