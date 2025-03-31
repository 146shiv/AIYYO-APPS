import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../../../components/ui/Section';
import { Button } from '../../../components/ui/Button';
import {
  Smartphone,
  Globe,
  Monitor,
  Cpu,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';

const services = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    icon: Smartphone,
    color: 'text-blue-500',
    description: 'Create powerful mobile applications that engage users and drive business growth.',
    features: [
      'Native iOS Development with Swift',
      'Native Android Development with Kotlin',
      'Cross-platform Development with Flutter',
      'React Native Applications',
      'Mobile UI/UX Design',
      'App Store Optimization',
    ],
    technologies: ['Swift', 'Kotlin', 'Flutter', 'React Native', 'Firebase'],
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: Globe,
    color: 'text-green-500',
    description: 'Build modern, responsive web applications that deliver exceptional user experiences.',
    features: [
      'Single Page Applications (SPA)',
      'Progressive Web Apps (PWA)',
      'Responsive Web Design',
      'Web Performance Optimization',
      'SEO-friendly Development',
      'API Integration',
    ],
    technologies: ['React', 'Next.js', 'Vue.js', 'Angular', 'Node.js'],
  },
  {
    id: 'desktop',
    title: 'Desktop Applications',
    icon: Monitor,
    color: 'text-purple-500',
    description: 'Develop high-performance desktop applications for Windows and macOS.',
    features: [
      'Cross-platform Desktop Apps',
      'Native Windows Applications',
      'Native macOS Applications',
      'System Integration',
      'Offline Capabilities',
      'Auto-updates',
    ],
    technologies: ['Electron', 'Kotlin Multiplatform', 'JavaFX', 'Swift'],
  },
  {
    id: 'custom',
    title: 'Custom Software',
    icon: Cpu,
    color: 'text-orange-500',
    description: 'Tailored software solutions that address your unique business challenges.',
    features: [
      'AI & Machine Learning Integration',
      'Process Automation',
      'Enterprise Solutions',
      'Cloud Integration',
      'Data Analytics',
      'IoT Solutions',
    ],
    technologies: ['Python', 'TensorFlow', 'AWS', 'Docker', 'Kubernetes'],
  },
];

export function ServiceDetails() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <Section background="light">
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Service Navigation */}
        <div className="lg:col-span-1">
          <h2 className="heading-3 mb-8">Our Services</h2>
          <div className="space-y-2">
            {services.map((service) => {
              const Icon = service.icon;
              const isActive = activeService.id === service.id;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveService(service)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'hover:bg-primary/5'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? 'text-white' : service.color}`} />
                  <span className="font-medium">{service.title}</span>
                  {isActive && <ChevronRight className="w-5 h-5 ml-auto" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Details */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <div className={`${activeService.color} w-16 h-16 rounded-xl flex items-center justify-center bg-current/10`}>
                <activeService.icon className="w-8 h-8 text-current" />
              </div>

              <h3 className="heading-3 mt-6">{activeService.title}</h3>
              <p className="mt-4 text-lg text-gray-600">
                {activeService.description}
              </p>

              {/* Features */}
              <div className="mt-8">
                <h4 className="text-xl font-semibold text-gray-900">Key Features</h4>
                <div className="mt-4 grid sm:grid-cols-2 gap-4">
                  {activeService.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-gray-600"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-8">
                <h4 className="text-xl font-semibold text-gray-900">Technologies</h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeService.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started with {activeService.title}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
} 