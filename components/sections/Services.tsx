"use client";

import { motion } from "framer-motion";
import { Code2, Palette, Zap, BarChart3, Lock, Users } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Build powerful, scalable web applications with modern technologies.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Create beautiful, intuitive interfaces that users love.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Lightning-fast load times and optimized user experience.",
  },
  {
    icon: BarChart3,
    title: "Analytics & SEO",
    description: "Data-driven strategies to grow your online presence.",
  },
  {
    icon: Lock,
    title: "Security",
    description: "Enterprise-grade security for your digital assets.",
  },
  {
    icon: Users,
    title: "Support",
    description: "24/7 dedicated support and maintenance services.",
  },
];

export function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="services"
      className="section-padding bg-gradient-to-b from-white dark:from-darker to-gray-50 dark:to-black"
    >
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive solutions to accelerate your digital transformation
            journey.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group p-8 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
