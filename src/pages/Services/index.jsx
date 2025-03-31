import { motion } from 'framer-motion';
import { Section } from '../../components/ui/Section';
import { ServiceHero } from './sections/ServiceHero';
import { ServiceDetails } from './sections/ServiceDetails';
import { ProcessSection } from './sections/ProcessSection';
import { TechnologyStack } from './sections/TechnologyStack';
import { CTASection } from './sections/CTASection';

export function Services() {
  return (
    <div className="pt-16">
      <ServiceHero />
      <ServiceDetails />
      <ProcessSection />
      <TechnologyStack />
      <CTASection />
    </div>
  );
} 