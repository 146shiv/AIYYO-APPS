import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  FileSearch, 
  Code2, 
  TestTube, 
  Rocket,
  ArrowRight 
} from 'lucide-react';
import { Section } from '../../../components/ui/Section';

const process = [
  {
    icon: Lightbulb,
    title: 'Discovery',
    description: 'We start by understanding your business goals, target audience, and project requirements.',
    color: 'text-yellow-500',
  },
  {
    icon: FileSearch,
    title: 'Planning',
    description: 'Our team creates a detailed project roadmap with timelines, milestones, and deliverables.',
    color: 'text-blue-500',
  },
  {
    icon: Code2,
    title: 'Development',
    description: 'We build your solution using the latest technologies and best development practices.',
    color: 'text-primary',
  },
  {
    icon: TestTube,
    title: 'Testing',
    description: 'Rigorous testing ensures your application is bug-free and performs optimally.',
    color: 'text-green-500',
  },
  {
    icon: Rocket,
    title: 'Deployment',
    description: 'We launch your application and provide ongoing support and maintenance.',
    color: 'text-orange-500',
  },
];

export function ProcessSection() {
  return (
    <Section>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-2">Our Development Process</h2>
          <p className="mt-4 text-lg text-gray-600">
            We follow a systematic approach to deliver high-quality software solutions
            that meet your business needs.
          </p>
        </motion.div>
      </div>

      <div className="mt-16 relative">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gray-200 -translate-y-1/2 hidden md:block" />

        <div className="grid md:grid-cols-5 gap-8">
          {process.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                className="relative flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-md relative z-10`}>
                  <Icon className="w-8 h-8 text-current" />
                </div>
                
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 left-[calc(50%+2rem)] w-[calc(100%-4rem)] -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-gray-300" />
                  </div>
                )}

                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Process Details */}
      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <motion.div
          className="bg-white p-6 rounded-xl shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-semibold text-gray-900">Agile Methodology</h4>
          <p className="mt-2 text-gray-600">
            We follow agile practices to ensure flexibility, transparency, and continuous delivery throughout the development process.
          </p>
        </motion.div>

        <motion.div
          className="bg-white p-6 rounded-xl shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h4 className="text-xl font-semibold text-gray-900">Regular Updates</h4>
          <p className="mt-2 text-gray-600">
            We maintain clear communication and provide regular progress updates to keep you informed at every stage.
          </p>
        </motion.div>

        <motion.div
          className="bg-white p-6 rounded-xl shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="text-xl font-semibold text-gray-900">Quality Assurance</h4>
          <p className="mt-2 text-gray-600">
            Our comprehensive testing and QA processes ensure your application meets the highest quality standards.
          </p>
        </motion.div>
      </div>
    </Section>
  );
} 