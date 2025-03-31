import { motion } from 'framer-motion';
import { Code2, Layers, Rocket, Users } from 'lucide-react';
import { Section } from '../../../components/ui/Section';

const benefits = [
  {
    title: 'Technical Excellence',
    description: 'Our team of expert developers ensures high-quality code and optimal performance across all platforms.',
    icon: Code2,
  },
  {
    title: 'Cross-platform Expertise',
    description: 'We deliver seamless experiences across mobile, web, and desktop platforms using the latest technologies.',
    icon: Layers,
  },
  {
    title: 'Innovation Focus',
    description: 'We stay ahead of the curve by implementing cutting-edge technologies and best practices.',
    icon: Rocket,
  },
  {
    title: 'Client Success',
    description: 'Our success is measured by the success of our clients and their satisfaction with our solutions.',
    icon: Users,
  },
];

export function WhyChooseUs() {
  return (
    <Section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div>
          <motion.h2 
            className="heading-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Why Choose AIYO APPS?
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            We combine technical expertise with innovative solutions to deliver exceptional results for our clients.
          </motion.p>

          <div className="mt-12 grid gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Image */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="aspect-square">
            <div className="w-full h-full bg-white rounded-xl overflow-hidden">
            <img
                src="/hero-image.png"
                alt="AIYO APPS Hero"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
} 