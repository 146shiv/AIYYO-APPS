import { Section } from '../../components/ui/Section';
import {Helmet} from "react-helmet"
import { LitePlanCard } from './liteplan';
import { ProPlanCard } from './proplan';

export function Pricing() {
  return (
    <div className="pt-16">
      <Helmet>
        <title>Pricing</title>
        <meta name="description" content="Learn more about our team and mission how we build apps." />
        <meta name="keywords" content="about, team, mission aiyo" />
      </Helmet>
      <Section>
        <h1 className="heading-1 pb-2 ">Simple predictable pricing </h1>

        <h2 className="heading-3 pb-2 text-black font-black ">
        Made for every stage of your business.
        </h2>
        {/* Add contact form and information here */}
        
      </Section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mt-10 px-4">
      <LitePlanCard />
      <ProPlanCard />
    </div>


    </div>
  );
} 