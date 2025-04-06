import { motion } from 'framer-motion';
import { Section } from '../../components/ui/Section';
import { ServiceHero } from './sections/ServiceHero';
import { ServiceDetails } from './sections/ServiceDetails';
import { ProcessSection } from './sections/ProcessSection';
import { TechnologyStack } from './sections/TechnologyStack';
import { CTASection } from './sections/CTASection';
import { Helmet } from 'react-helmet';

export function Services() {
  return (
    <div className="pt-16">
      <Helmet>
        <title>Services</title>
        <meta name="description" content="Learn more about our team and mission how we build apps." />
        <meta name="keywords" content="about, team, mission aiyo" />
      </Helmet>
      <ServiceHero />
      <ServiceDetails />
      <ProcessSection />
      <TechnologyStack />
      <CTASection />
    </div>
  );
} 