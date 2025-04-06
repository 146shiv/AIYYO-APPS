import { motion } from 'framer-motion';
import { Section } from '../../../components/ui/Section';
import { FaAndroid, FaApple, FaReact , FaVuejs, FaAngular, FaNodeJs} from "react-icons/fa";
import { SiFlutter, SiSwift, SiNextdotjs, SiElectron, SiKotlin, SiExpress, SiKtor, SiSpringboot } from "react-icons/si";

// const iconsize = "w-6,h-6";
const technologies = {
  mobile: [

    { name: 'Android', tech: 'Kotlin, Java', icon: () => <FaAndroid className="text-green-500 w-6 h-6 " /> },
    { name: 'iOS', tech: 'Swift', icon: () => <FaApple className="text-gray-700 w-6 h-6" /> },
    { name: 'Flutter', tech: 'Cross-platform', icon: () => <SiFlutter className="text-blue-500 w-6 h-6" /> },
    { name: 'React Native', tech: 'Cross-platform', icon: () => <FaReact className="text-blue-400 w-6 h-6" /> },
  ],


  web: [
    { name: 'React', tech: 'Frontend', icon: () => <FaReact className="text-blue-400 w-6 h-6" /> },
    { name: 'Next.js', tech: 'Full-stack React', icon: () => <SiNextdotjs className="text-black w-6 h-6" /> },
    { name: 'Vue.js', tech: 'Frontend', icon: () => <FaVuejs className="text-green-500 w-6 h-6" /> },
    { name: 'Angular', tech: 'Frontend', icon: () => <FaAngular className="text-red-500 w-6 h-6" /> },
  ],
  desktop: [
    { name: 'Electron', tech: 'Cross-platform', icon: () => <SiElectron className="text-blue-500 w-6 h-6" /> },
    { name: 'KMP', tech: 'Kotlin Multiplatform', icon: () => <SiKotlin className="text-purple-500 w-6 h-6" /> },
  ],
  backend: [
    { name: 'Node.js', tech: 'Backend', icon: () => <FaNodeJs className="text-green-600 w-6 h-6" /> },
    { name: 'Express', tech: 'Backend', icon: () => <SiExpress className="text-gray-600 w-6 h-6" /> },
    { name: 'Ktor', tech: 'Backend', icon: () => <SiKtor className="text-blue-600 w-6 h-6" /> },
    { name: 'Spring Boot', tech: 'Backend', icon: () => <SiSpringboot className="text-green-700 w-6 h-6" /> },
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
  <h3 className="text-xl font-semibold text-primary ml-11">Mobile</h3>
  <div className="space-y-4">
    {technologies.mobile.map((tech) => (
      <div
        key={tech.name}
        className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4"
      >
        <div className="w-8 h-8 flex items-center justify-center">
          {tech.icon && tech.icon()}
        </div>
        <div>
          <div className="font-medium text-gray-900">{tech.name}</div>
          <div className="text-sm text-gray-600">{tech.tech}</div>
        </div>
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
  <h3 className="text-xl font-semibold text-primary ml-11">Web</h3>
  <div className="space-y-4">
    {technologies.web.map((tech) => (
      <div
        key={tech.name}
        className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4"
      >
        <div className="w-8 h-8 flex items-center justify-center">
          {tech.icon && tech.icon()}
        </div>
        <div>
          <div className="font-medium text-gray-900">{tech.name}</div>
          <div className="text-sm text-gray-600">{tech.tech}</div>
        </div>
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
          <h3 className="text-xl font-semibold text-primary ml-11">Desktop</h3>
          <div className="space-y-4">
            {technologies.desktop.map((tech) => (
              <div key={tech.name} 
              className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4">
                <div className="w-8 h-8 flex items-center justify-center">
                {tech.icon && tech.icon()}
                </div>
                 <div>
                    <div className="font-medium text-gray-900">{tech.name}</div>
                    <div className="text-sm text-gray-600">{tech.tech}</div>
                  </div>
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
          <h3 className="text-xl font-semibold text-primary ml-11">Backend</h3>
          <div className="space-y-4">
            {technologies.backend.map((tech) => (
            <div
             key={tech.name}
              className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4"
    >
              <div className="w-8 h-8 flex items-center justify-center">
              {tech.icon && tech.icon()}
              </div>
            <div>
              <div className="font-medium text-gray-900">{tech.name}</div>
              <div className="text-sm text-gray-600">{tech.tech}</div>
            </div>
          </div>
          ))}
        </div>

          
        </motion.div>
      </div>
    </Section>
  );
} 