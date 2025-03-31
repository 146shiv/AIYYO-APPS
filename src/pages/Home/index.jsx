import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { FeaturedProjects } from './sections/FeaturedProjects';
import { Technologies } from './sections/Technologies';

export function Home() {
  return (
    <div className="pt-16">
      <Hero />
      <Services />
      <WhyChooseUs />
      <FeaturedProjects />
      <Technologies />
    </div>
  );
} 