"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white dark:from-darker dark:via-black dark:to-darker pt-32 pb-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

      <div className="section-padding">
        <div className="container-custom">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/30 mb-6 w-fit mx-auto"
            >
              <Star size={16} className="text-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">
                Welcome to DigitalFlow
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight"
            >
              Transform Your Business with{" "}
              <span className="gradient-primary text-transparent bg-clip-text">
                Digital Excellence
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
            >
              We create stunning digital experiences that drive growth. From web
              design to full-stack development, we're your partner in digital
              transformation.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <Link href="#contact" className="group">
                <button className="px-8 py-4 bg-primary text-white rounded-lg hover:bg-secondary transition-colors flex items-center gap-2 font-medium text-lg">
                  Get Started
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-2 transition-transform"
                  />
                </button>
              </Link>
              <button className="px-8 py-4 border-2 border-primary text-primary dark:text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium text-lg">
                Watch Demo
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 sm:gap-8 max-w-2xl mx-auto"
            >
              {[
                { number: "50+", label: "Clients" },
                { number: "200+", label: "Projects" },
                { number: "5★", label: "Rating" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Hero Image placeholder */}
            <motion.div
              variants={itemVariants}
              className="mt-16 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl"
            >
              <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-4">🚀</div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Your amazing project showcase here
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
