import Faq from "./faq";
import FeaturesSection from "./features-section";
import HeroSection from "./hero-section";
import NewsletterComponent from "./newsletter";

export function LandingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="pb-6 pt-8">
        <HeroSection />
      </section>

      <section className="py-6">
        <FeaturesSection />
      </section>

      <section className="py-10">
        <Faq />
      </section>

      <section id="email-subscription" className="py-10 pb-16">
        <NewsletterComponent />
      </section>
    </div>
  );
}
