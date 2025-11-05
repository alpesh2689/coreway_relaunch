import Hero from '../components/home/Hero';
import TrustedBy from '../components/home/TrustedBy';
import MagicalNumbers from '../components/home/MagicalNumbers';
import Services from '../components/home/Services';
import Expertise from '../components/home/Expertise';
import Integrations from '../components/home/Integrations';
import Testimonials from '../components/home/Testimonials';
import PageCTA from '../components/PageCTA';
import PortfolioHighlights from '../components/home/PortfolioHighlights';

export const metadata = {
  title: 'Coreway Solution - Workflow Automation Platform | Automate Without Limits',
  description:
    "Build complex automations 10x faster without fighting APIs. Connect everything with Coreway Solution's powerful workflow automation platform.",
  openGraph: {
    title: 'Coreway Solution - Workflow Automation Platform',
    description:
      "Build complex automations 10x faster without fighting APIs. Connect everything with Coreway Solution's powerful workflow automation platform.",
    type: 'website',
    url: 'https://yourdomain.com', // Replace with actual domain
  },
  alternates: {
    canonical: 'https://yourdomain.com', // Replace with actual domain
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <MagicalNumbers />
      <Services />
      <Expertise />
      <PortfolioHighlights />
      <Integrations />
      <Testimonials />
      <PageCTA
        badge="Start automating today"
        title="Ready to transform your workflows?"
        description="Join thousands of teams using Coreway to automate their work and focus on what matters most. Build powerful automations in minutes, not hours."
        primaryButtonText="Get started for free"
        secondaryButtonText="Talk to sales"
        footerText="No credit card required • Free forever for core features • Cancel anytime"
      />
    </>
  );
}
