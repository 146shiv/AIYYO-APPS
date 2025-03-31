import { motion } from 'framer-motion';
import { Section } from '../../../components/ui/Section';

const technologies = {
  mobile: [
    { name: 'Android', tech: 'Kotlin, Java' },
    { name: 'iOS', tech: 'Swift' },
    { name: 'Flutter', tech: 'Cross-platform' },
    { name: 'React Native', tech: 'Cross-platform' },
  ],
  web: [
    { name: 'React', tech: 'Frontend' },
    { name: 'Next.js', tech: 'Full-stack React' },
    { name: 'Vue.js', tech: 'Frontend' },
    { name: 'Angular', tech: 'Frontend' },
  ],
  desktop: [
    { name: 'Electron', tech: 'Cross-platform' },
    { name: 'KMP', tech: 'Kotlin Multiplatform' },
  ],
  backend: [
    { name: 'Node.js', tech: 'Backend' },
    { name: 'Express', tech: 'Backend' },
    { name: 'Ktor', tech: 'Backend' },
    { name: 'Spring Boot', tech: 'Backend' },
  ],
};

export function Technologies() {
  return (
    <Section>
      <div className="text-center">
        <motion.h2 
          className="heading-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Technologies We Use
        </motion.h2>
        <motion.p 
          className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          We leverage the latest and most powerful technologies to build robust and scalable applications.
        </motion.p>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Mobile */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold text-primary">Mobile</h3>
          <div className="space-y-4">
            {technologies.mobile.map((tech) => (
              <div key={tech.name} className="bg-white p-4 rounded-lg shadow-sm">
                <div className="font-medium text-gray-900">{tech.name}</div>
                <div className="text-sm text-gray-600">{tech.tech}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Web */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xl font-semibold text-primary">Web</h3>
          <div className="space-y-4">
            {technologies.web.map((tech) => (
              <div key={tech.name} className="bg-white p-4 rounded-lg shadow-sm">
                <div className="font-medium text-gray-900">{tech.name}</div>
                <div className="text-sm text-gray-600">{tech.tech}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Desktop */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold text-primary">Desktop</h3>
          <div className="space-y-4">
            {technologies.desktop.map((tech) => (
              <div key={tech.name} className="bg-white p-4 rounded-lg shadow-sm">
                <div className="font-medium text-gray-900">{tech.name}</div>
                <div className="text-sm text-gray-600">{tech.tech}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Backend */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold text-primary">Backend</h3>
          <div className="space-y-4">
            {technologies.backend.map((tech) => (
              <div key={tech.name} className="bg-white p-4 rounded-lg shadow-sm">
                <div className="font-medium text-gray-900">{tech.name}</div>
                <div className="text-sm text-gray-600">{tech.tech}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
} 