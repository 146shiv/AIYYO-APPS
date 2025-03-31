import { PortfolioHero } from './sections/PortfolioHero';
import { ProjectGrid } from './sections/ProjectGrid';
import { ClientTestimonials } from './sections/ClientTestimonials';
import { CaseStudies } from './sections/CaseStudies';
import { CTASection } from '../Services/sections/CTASection';

export function Portfolio() {
  return (
    <div className="pt-16">
      <PortfolioHero />
      <ProjectGrid />
      <ClientTestimonials />
      <CaseStudies />
      <CTASection />
    </div>
  );
} 