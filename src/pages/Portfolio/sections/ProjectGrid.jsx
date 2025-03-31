import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Section } from '../../../components/ui/Section';

const projects = [
  {
    title: 'E-commerce Mobile App',
    description: 'A feature-rich mobile app for a leading e-commerce brand with personalized recommendations and AR product view.',
    image: '/projects/ecommerce-app.jpg',
    category: 'Mobile Apps',
    tech: ['Flutter', 'Firebase', 'Node.js'],
    link: '#',
    github: '#',
  },
  {
    title: 'Healthcare Platform',
    description: 'Comprehensive healthcare management system with telemedicine and electronic health records.',
    image: '/projects/healthcare-platform.jpg',
    category: 'Web Apps',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    link: '#',
  },
  {
    title: 'AI-Powered Analytics',
    description: 'Machine learning platform for business analytics and predictive modeling.',
    image: '/projects/ai-analytics.jpg',
    category: 'AI & ML',
    tech: ['Python', 'TensorFlow', 'React'],
    link: '#',
  },
  {
    title: 'Cross-platform Desktop App',
    description: 'Professional video editing software built with Electron for Windows and macOS.',
    image: '/projects/video-editor.jpg',
    category: 'Desktop Apps',
    tech: ['Electron', 'React', 'FFmpeg'],
    link: '#',
    github: '#',
  },
  {
    title: 'Enterprise Resource Planning',
    description: 'Custom ERP solution for manufacturing industry with real-time monitoring.',
    image: '/projects/erp-system.jpg',
    category: 'Enterprise',
    tech: ['Angular', 'Spring Boot', 'PostgreSQL'],
    link: '#',
  },
  {
    title: 'Fintech Mobile App',
    description: 'Secure mobile banking application with biometric authentication and instant transfers.',
    image: '/projects/fintech-app.jpg',
    category: 'Mobile Apps',
    tech: ['Kotlin', 'Spring Boot', 'PostgreSQL'],
    link: '#',
  },
];

export function ProjectGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <Section background="light">
      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="wait">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              onHoverStart={() => setHoveredProject(project.title)}
              onHoverEnd={() => setHoveredProject(null)}
            >
              <div className="aspect-video bg-gray-100 relative overflow-hidden">
                <img
                  src="/hero-image.png"
                  alt="AIYO APPS Hero"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-10" />
                {hoveredProject === project.title && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4"
                  >
                    <a
                      href={project.link}
                      className="p-2 rounded-full bg-white text-primary hover:bg-primary hover:text-white transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-6 h-6" />
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        className="p-2 rounded-full bg-white text-primary hover:bg-primary hover:text-white transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-6 h-6" />
                      </a>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Project Info */}
              <div className="p-6">
                <span className="text-sm font-medium text-primary">
                  {project.category}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-gray-900">
                  {project.title}
                </h3>
                <p className="mt-2 text-gray-600 line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium text-primary bg-primary/5 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Load More Button */}
      <div className="mt-12 text-center">
        <motion.button
          className="px-6 py-3 text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Load More Projects
        </motion.button>
      </div>
    </Section>
  );
} 