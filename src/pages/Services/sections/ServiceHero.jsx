import { motion } from 'framer-motion';
import { ArrowRight, Code, Smartphone, Globe, Monitor } from 'lucide-react';
import { Section } from '../../../components/ui/Section';
import { Button } from '../../../components/ui/Button';

const serviceIcons = [
  { icon: Smartphone, color: 'text-blue-500', delay: 0.2 },
  { icon: Globe, color: 'text-green-500', delay: 0.3 },
  { icon: Monitor, color: 'text-purple-500', delay: 0.4 },
  { icon: Code, color: 'text-orange-500', delay: 0.5 },
];

export function ServiceHero() {
  return (
    <Section className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-primary opacity-10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-primary opacity-10 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="heading-1 bg-gradient-primary text-transparent bg-clip-text">
            Comprehensive Software Development Services
          </h1>
          <p className="mt-6 text-xl text-gray-600">
            From mobile apps to enterprise solutions, we deliver cutting-edge software
            that drives business growth and user engagement.
          </p>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Button size="lg" className="flex items-center gap-2">
            Start Your Project
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button variant="secondary" size="lg">
            View Our Process
          </Button>
        </motion.div>

        {/* Service Icons */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {serviceIcons.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: service.delay }}
              >
                <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center bg-current/10`}>
                  <Icon className="w-8 h-8 text-current" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div>
            <div className="text-4xl font-bold text-primary">100+</div>
            <div className="mt-2 text-gray-600">Projects Delivered</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary">50+</div>
            <div className="mt-2 text-gray-600">Happy Clients</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary">5+</div>
            <div className="mt-2 text-gray-600">Years Experience</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary">24/7</div>
            <div className="mt-2 text-gray-600">Support</div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
} 