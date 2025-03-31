import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { Section } from '../../../components/ui/Section';
import { Button } from '../../../components/ui/Button';

export function CTASection() {
  return (
    <Section className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-primary opacity-10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-primary opacity-10 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-2">Ready to Start Your Project?</h2>
          <p className="mt-4 text-lg text-gray-600">
            Let's discuss how we can help bring your ideas to life with our expert
            development services.
          </p>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <Button size="lg" className="flex items-center gap-2">
            Start Your Project
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button variant="secondary" size="lg" className="flex items-center gap-2">
            Schedule a Call
            <Phone className="w-5 h-5" />
          </Button>
        </motion.div>

        {/* Contact Options */}
        <motion.div
          className="mt-12 grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <MessageCircle className="w-8 h-8 text-primary mx-auto" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              Chat with Us
            </h3>
            <p className="mt-2 text-gray-600">
              Get instant responses to your questions through our live chat support.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <Phone className="w-8 h-8 text-primary mx-auto" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              Call Us
            </h3>
            <p className="mt-2 text-gray-600">
              Schedule a call with our experts to discuss your project in detail.
            </p>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.p
          className="mt-12 text-sm text-gray-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          We typically respond within 24 hours during business days.
        </motion.p>
      </div>
    </Section>
  );
} 