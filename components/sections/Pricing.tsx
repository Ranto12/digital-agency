"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "$999",
    description: "Perfect for small projects and startups.",
    features: [
      "Up to 5 pages",
      "Basic design",
      "Mobile responsive",
      "SSL certificate",
      "1 month support",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$2,999",
    description: "Great for growing businesses.",
    features: [
      "Up to 20 pages",
      "Custom design",
      "Mobile responsive",
      "SSL certificate",
      "E-commerce ready",
      "6 months support",
      "Priority support",
      "Analytics integration",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale projects.",
    features: [
      "Unlimited pages",
      "Full custom development",
      "Mobile responsive",
      "Advanced security",
      "Full e-commerce",
      "12+ months support",
      "24/7 phone support",
      "API integration",
      "Custom features",
    ],
    highlighted: false,
  },
];

export function Pricing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="pricing"
      className="section-padding bg-gradient-to-b from-gray-50 dark:from-black to-white dark:to-darker"
    >
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. No hidden fees.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-gradient-to-br from-primary to-secondary text-white shadow-2xl scale-105 md:scale-110"
                  : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
              }`}
            >
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p
                className={
                  plan.highlighted
                    ? "text-white/80 mb-6"
                    : "text-gray-600 dark:text-gray-400 mb-6"
                }
              >
                {plan.description}
              </p>

              <div className="mb-6">
                <span
                  className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-gray-900 dark:text-white"}`}
                >
                  {plan.price}
                </span>
                {plan.price !== "Custom" && (
                  <span
                    className={
                      plan.highlighted
                        ? "text-white/80"
                        : "text-gray-600 dark:text-gray-400"
                    }
                  >
                    {" "}
                    per project
                  </span>
                )}
              </div>

              <button
                className={`w-full py-3 rounded-lg font-medium mb-8 transition-colors ${
                  plan.highlighted
                    ? "bg-white text-primary hover:bg-gray-100"
                    : "bg-primary text-white hover:bg-secondary"
                }`}
              >
                Get Started
              </button>

              <ul className="space-y-4">
                {plan.features.map((feature, featureIdx) => (
                  <li key={featureIdx} className="flex items-center gap-3">
                    <Check
                      size={20}
                      className={
                        plan.highlighted ? "text-white" : "text-primary"
                      }
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 dark:text-gray-400">
            Need a custom solution?{" "}
            <Link
              href="#contact"
              className="text-primary font-semibold hover:text-secondary transition-colors"
            >
              Contact us
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
