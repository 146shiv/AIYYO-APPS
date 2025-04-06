import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { FeaturedProjects } from './sections/FeaturedProjects';
import { Technologies } from './sections/Technologies';
import { Helmet } from 'react-helmet';

export function Home() {
  return (
    <div className="pt-16">
      <Helmet>
        <title>Home</title>
        <meta name="description" content="Learn more about our team and mission how we build apps." />
        <meta name="keywords" content="about, team, mission aiyo" />
      </Helmet>
      <Hero />
      <Services />
      <WhyChooseUs />
      <FeaturedProjects />
      <Technologies />
    </div>
  );
} 