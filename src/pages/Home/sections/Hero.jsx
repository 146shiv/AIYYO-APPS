import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../../components/ui/Section';
import { Button } from '../../../components/ui/Button';


export function Hero() {
  return (
    <Section className="pt-24 pb-16 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="heading-1 bg-gradient-primary text-transparent bg-clip-text pb-2">
          Smarter Solutions, Better Experiences.
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            We specialize in creating exceptional mobile, web, and desktop applications
            that help businesses thrive in the digital age.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" className="flex items-center gap-2 hover:bg-white">
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </Button>
            {/* <Button variant="secondary" size="lg" >
              View Our Work
            </Button> */}
          </div>
        </motion.div>

        {/* Image/Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square">
            <div className="w-full h-full bg-white rounded-xl overflow-hidden">
            <img
                src="/hero.png"
                alt="AIYO APPS Hero"
                className="w-full h-200 object-cover"
              />
            </div>
          </div>

          {/* Floating Elements */}
          <motion.div
            className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, -90, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </Section>
  );
} 