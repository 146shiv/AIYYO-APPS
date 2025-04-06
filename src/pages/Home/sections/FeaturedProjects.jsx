import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '../../../components/ui/Section';
import { Button } from '../../../components/ui/Button';

const projects = [
  {
    title: 'E-commerce Mobile App',
    description: 'A cross-platform mobile app built with Flutter for a leading e-commerce brand.',
    category: 'Mobile App',
    image: '/ecommerce.jpg',
  },
  {
    title: 'Healthcare Platform',
    description: 'A comprehensive web platform for healthcare providers using React and Node.js.',
    category: 'Web App',
    image: '/healthcare.jpg',
  },
  {
    title: 'Desktop Trading Tool',
    description: 'High-performance desktop application for real-time trading using Electron.',
    category: 'Desktop App',
    image: '/desktop.jpg',
  },
];

export function FeaturedProjects() {
  return (
    <Section background="light">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <motion.h2 
            className="heading-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-gray-600 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Take a look at some of our successful projects that showcase our expertise and capabilities.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {/* <Button variant="secondary" className="flex items-center gap-2">
            View All Projects
            <ArrowUpRight className="w-4 h-4" />
          </Button> */}
        </motion.div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="aspect-video bg-gray-100 relative overflow-hidden">
            <img
                src={project.image}  
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10 group-hover:opacity-20 transition-opacity" />
            </div>
            <div className="p-6">
              <span className="text-sm font-medium text-primary">
                {project.category}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-gray-900 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 text-gray-600">
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
} 