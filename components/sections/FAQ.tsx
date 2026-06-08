"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What technologies do you use?",
    answer:
      "We use cutting-edge technologies like Next.js, React, TypeScript, Tailwind CSS, and more. Our tech stack is chosen to ensure scalability, performance, and maintainability.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on complexity and scope. A simple landing page might take 2-3 weeks, while a full e-commerce platform could take 2-3 months. We provide detailed timelines during the consultation.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes! We offer different support packages ranging from 1 month to 12+ months. We can also provide hourly support for minor updates and maintenance.",
  },
  {
    question: "What is your process?",
    answer:
      "Our process includes: 1) Discovery & Planning, 2) Design & Mockups, 3) Development, 4) Testing & QA, 5) Launch, 6) Post-launch Support. We communicate regularly throughout.",
  },
  {
    question: "Can you help with SEO?",
    answer:
      "Absolutely! We optimize websites for search engines during development and can provide additional SEO services. We follow best practices for performance, structure, and content.",
  },
  {
    question: "What if I need changes after launch?",
    answer:
      "No problem! We include support in all our plans. Major changes may require additional investment, but minor tweaks and updates are covered by your support package.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section
      id="faq"
      className="section-padding bg-gradient-to-b from-gray-50 dark:from-black to-white dark:to-darker"
    >
      <div className="container-custom max-w-3xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Get answers to common questions about our services and process.
          </p>
        </motion.div>

        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden bg-white dark:bg-gray-900 hover:border-primary dark:hover:border-primary transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between font-semibold text-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <span>{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} className="text-primary" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-200 dark:border-gray-800"
                  >
                    <div className="px-6 py-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
