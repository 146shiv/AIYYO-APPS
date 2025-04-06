import { Section } from '../../components/ui/Section';
import {Helmet} from "react-helmet"

export function Contact() {
  return (
    <div className="pt-16">
      <Helmet>
        <title>Contact</title>
        <meta name="description" content="Learn more about our team and mission how we build apps." />
        <meta name="keywords" content="about, team, mission aiyo" />
      </Helmet>
      <Section>
        <h1 className="heading-1">Contact Us</h1>
        {/* Add contact form and information here */}
      </Section>
    </div>
  );
} 