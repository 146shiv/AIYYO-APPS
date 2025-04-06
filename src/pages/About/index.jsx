import { Section } from '../../components/ui/Section';
import { Helmet } from "react-helmet";
import { motion } from 'framer-motion';
 

export function About() {
  return (
    <div className="pt-16">
      <Helmet>
        <title>About</title>
        <meta
          name="description"
          content="Learn more about our team and mission how we build apps."
        />
        <meta name="keywords" content="about, team, mission, aiyo" />
      </Helmet>

      <Section className="pt-24 pb-16 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="heading-1 bg-gradient-primary text-transparent bg-clip-text pb-2">
              About us
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-xl">
            At AIYO APPS, we specialize in crafting high-quality mobile apps, iOS solutions, 
            and websites using the latest technology. Our mission is to deliver smooth, 
            high-performance, and user-friendly applications that drive success for businesses 
            and individuals alike.
            </p>
            <p className="mt-6 text-lg text-gray-600 max-w-xl">
            With a focus on innovation, efficiency, and affordability, we ensure top-tier 
            software solutions at cost-effective rates without compromising quality. 
            Whether you're looking for a custom mobile app, a seamless website, or an 
            enterprise solution, our expert team is here to bring your vision to life.
            </p>
            <p className="mt-6 text-lg text-gray-600 max-w-xl">
            Join us in shaping the future of digital experiences—where technology meets 
            excellence.

            </p>
          
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square">
              <div className="w-full h-full bg-white rounded-xl overflow-hidden pt-30">
                <img
                  src="/aboutimg.png"
                  alt="AIYO APPS Hero"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </Section>
    </div>
  );
}
