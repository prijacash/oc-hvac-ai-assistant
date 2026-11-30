import { BuiltWith } from "@/components/built-with";
import { ChatPanel } from "@/components/chat-panel";
import { DemoShop } from "@/components/demo-shop";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="main">
        <Hero />
        <ChatPanel />
        <HowItWorks />
        <DemoShop />
        <BuiltWith />
      </main>
      <SiteFooter />
    </div>
  );
}
