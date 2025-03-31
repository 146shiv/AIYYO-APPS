import { motion } from 'framer-motion';
import { Section } from '../../../components/ui/Section';

const technologies = {
  mobile: {
    title: 'Mobile',
    items: [
      { name: 'Swift', level: 'Expert' },
      { name: 'Kotlin', level: 'Expert' },
      { name: 'Flutter', level: 'Expert' },
      { name: 'React Native', level: 'Expert' },
      { name: 'Firebase', level: 'Expert' },
      { name: 'SQLite', level: 'Advanced' },
    ],
  },
  frontend: {
    title: 'Frontend',
    items: [
      { name: 'React', level: 'Expert' },
      { name: 'Next.js', level: 'Expert' },
      { name: 'Vue.js', level: 'Advanced' },
      { name: 'Angular', level: 'Advanced' },
      { name: 'TypeScript', level: 'Expert' },
      { name: 'Tailwind CSS', level: 'Expert' },
    ],
  },
  backend: {
    title: 'Backend',
    items: [
      { name: 'Node.js', level: 'Expert' },
      { name: 'Express', level: 'Expert' },
      { name: 'Ktor', level: 'Advanced' },
      { name: 'Spring Boot', level: 'Advanced' },
      { name: 'PostgreSQL', level: 'Expert' },
      { name: 'MongoDB', level: 'Expert' },
    ],
  },
  devops: {
    title: 'DevOps & Cloud',
    items: [
      { name: 'Docker', level: 'Expert' },
      { name: 'Kubernetes', level: 'Advanced' },
      { name: 'AWS', level: 'Expert' },
      { name: 'GCP', level: 'Advanced' },
      { name: 'CI/CD', level: 'Expert' },
      { name: 'Terraform', level: 'Advanced' },
    ],
  },
};

const levelColors = {
  Expert: 'bg-primary',
  Advanced: 'bg-blue-500',
  Intermediate: 'bg-green-500',
};

export function TechnologyStack() {
  return (
    <Section background="light">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-2">Technology Stack</h2>
          <p className="mt-4 text-lg text-gray-600">
            We use cutting-edge technologies to build scalable and efficient solutions
            for our clients.
          </p>
        </motion.div>
      </div>

      <div className="mt-16 grid md:grid-cols-2 gap-8">
        {Object.values(technologies).map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            className="bg-white rounded-xl p-6 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: categoryIndex * 0.1 }}
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              {category.title}
            </h3>
            <div className="space-y-4">
              {category.items.map((tech, techIndex) => (
                <motion.div
                  key={tech.name}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (categoryIndex * 0.1) + (techIndex * 0.05) }}
                >
                  <span className="text-gray-900">{tech.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{tech.level}</span>
                    <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${levelColors[tech.level]}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: (categoryIndex * 0.1) + (techIndex * 0.05) }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-12 text-center">
        <motion.p
          className="text-gray-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Our team continuously learns and adopts new technologies to stay ahead in the
          rapidly evolving tech landscape.
        </motion.p>
      </div>
    </Section>
  );
} 