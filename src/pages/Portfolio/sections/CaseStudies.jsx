import { motion } from 'framer-motion';
import { TrendingUp, Users, Clock, Award } from 'lucide-react';
import { Section } from '../../../components/ui/Section';

const caseStudies = [
  {
    title: 'Revolutionizing Healthcare Delivery',
    client: 'MediCare Plus',
    image: '/case-studies/healthcare.jpg',
    challenge: 'The client needed a secure, HIPAA-compliant telemedicine platform that could handle high patient volumes while maintaining excellent performance.',
    solution: 'We developed a scalable React Native app with real-time video consultations, electronic health records, and automated appointment scheduling.',
    outcomes: [
      {
        metric: '300%',
        label: 'Increase in Patient Consultations',
        icon: TrendingUp,
      },
      {
        metric: '50,000+',
        label: 'Active Monthly Users',
        icon: Users,
      },
      {
        metric: '85%',
        label: 'Reduction in Wait Times',
        icon: Clock,
      },
      {
        metric: '4.8/5',
        label: 'User Satisfaction Score',
        icon: Award,
      },
    ],
    technologies: ['React Native', 'Node.js', 'MongoDB', 'WebRTC', 'AWS'],
  },
  {
    title: 'E-commerce Platform Transformation',
    client: 'FashionFlex',
    image: '/case-studies/ecommerce.jpg',
    challenge: "The client's legacy system couldn't handle growing traffic and needed modern features to compete in the fashion e-commerce space.",
    solution: 'We built a high-performance e-commerce platform with AI-powered recommendations, AR try-on features, and seamless payment integration.',
    outcomes: [
      {
        metric: '200%',
        label: 'Revenue Growth',
        icon: TrendingUp,
      },
      {
        metric: '1M+',
        label: 'Monthly Active Users',
        icon: Users,
      },
      {
        metric: '60%',
        label: 'Improved Conversion Rate',
        icon: Clock,
      },
      {
        metric: '4.9/5',
        label: 'Customer Rating',
        icon: Award,
      },
    ],
    technologies: ['Next.js', 'Python', 'PostgreSQL', 'TensorFlow', 'GCP'],
  },
];

export function CaseStudies() {
  return (
    <Section background="light">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Case Studies
          </motion.h2>
          <motion.p
            className="mt-4 text-lg text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Discover how we've helped businesses achieve their goals
          </motion.p>
        </div>

        {/* Case Studies Grid */}
        <div className="space-y-24">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              {/* Image Section */}
              <div className={`rounded-2xl overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content Section */}
              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {study.title}
                </h3>
                <p className="text-primary font-medium mb-6">
                  Client: {study.client}
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Challenge
                    </h4>
                    <p className="text-gray-600">{study.challenge}</p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Solution
                    </h4>
                    <p className="text-gray-600">{study.solution}</p>
                  </div>

                  {/* Outcomes Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {study.outcomes.map((outcome) => (
                      <div
                        key={outcome.label}
                        className="bg-white p-4 rounded-lg shadow-sm"
                      >
                        <outcome.icon className="w-6 h-6 text-primary mb-2" />
                        <div className="text-2xl font-bold text-gray-900">
                          {outcome.metric}
                        </div>
                        <div className="text-sm text-gray-600">
                          {outcome.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary/5 text-primary rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
} 