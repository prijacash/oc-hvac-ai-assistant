import { AreaSection } from "@/components/area-section";
import { BuiltWith } from "@/components/built-with";
import { ChatWidget } from "@/components/chat-widget";
import { CtaBand } from "@/components/cta-band";
import { DemoBanner } from "@/components/demo-banner";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { ReviewsSection } from "@/components/reviews-section";
import { ServicesSection } from "@/components/services-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TrustStrip } from "@/components/trust-strip";
import { listServiceCities } from "@/lib/knowledge/cities";

export default function Home() {
  const cities = listServiceCities();

  return (
    <div id="top">
      <DemoBanner />
      <SiteHeader />
      <main id="main">
        <Hero />
        <HowItWorks />
        <BuiltWith />
        <TrustStrip />
        <ServicesSection />
        <AreaSection cities={cities} />
        <ReviewsSection />
        <CtaBand />
      </main>
      <SiteFooter />
      <ChatWidget />
    </div>
  );
}
