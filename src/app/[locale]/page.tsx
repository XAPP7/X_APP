import { PageTransition } from "@/components/layout/page-transition";
import { AppGrid } from "@/components/marketing/app-grid";
import { Faq } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { PricingBlock } from "@/components/marketing/pricing-block";
import { getApps } from "@/lib/apps/queries";

export default async function HomePage() {
  const apps = await getApps();

  return (
    <PageTransition>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero apps={apps} />
        <AppGrid apps={apps} />
        <HowItWorks />
        <PricingBlock />
        <Faq />
      </main>
    </PageTransition>
  );
}
