import { PortfolioHero } from './sections/PortfolioHero';
import { ProjectGrid } from './sections/ProjectGrid';
import { ClientTestimonials } from './sections/ClientTestimonials';
import { CaseStudies } from './sections/CaseStudies';
import { CTASection } from '../Services/sections/CTASection';
import { Helmet } from 'react-helmet';

export function Portfolio() {
  return (
    <div className="pt-16">
      <Helmet>
        <title>Portfolio</title>
        <meta name="description" content="Learn more about our team and mission how we build apps." />
        <meta name="keywords" content="about, team, mission aiyo" />
      </Helmet>
      <PortfolioHero />
      <ProjectGrid />
      <ClientTestimonials />
      <CaseStudies />
      <CTASection />
    </div>
  );
} 