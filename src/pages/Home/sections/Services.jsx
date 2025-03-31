import { motion } from 'framer-motion';
import { Smartphone, Globe, Monitor, Cpu } from 'lucide-react';
import { Section } from '../../../components/ui/Section';

const services = [
  {
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile apps for iOS and Android using Flutter, React Native, and native technologies.',
    icon: Smartphone,
    color: 'text-blue-500',
  },
  {
    title: 'Web Development',
    description: 'Modern web applications using React, Next.js, Vue, and Angular with responsive design and optimal performance.',
    icon: Globe,
    color: 'text-green-500',
  },
  {
    title: 'Desktop Apps',
    description: 'Cross-platform desktop applications using Electron and Kotlin Multiplatform for Windows and macOS.',
    icon: Monitor,
    color: 'text-purple-500',
  },
  {
    title: 'Custom Software',
    description: 'Tailored software solutions with AI integration, automation, and industry-specific features.',
    icon: Cpu,
    color: 'text-orange-500',
  },
];

export function Services() {
  return (
    <Section background="light">
      <div className="text-center">
        <motion.h2 
          className="heading-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Services
        </motion.h2>
        <motion.p 
          className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          We offer comprehensive development solutions to help your business succeed in the digital world.
        </motion.p>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`${service.color} w-12 h-12 rounded-lg flex items-center justify-center bg-current/10`}>
                <Icon className="w-6 h-6 text-current" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                {service.title}
              </h3>
              <p className="mt-2 text-gray-600">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
} 