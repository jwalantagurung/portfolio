"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const stats = [
    { value: "3+", label: "Years Experience", icon: "🚀" },
    { value: "20+", label: "Projects Completed", icon: "💼" },
    { value: "10+", label: "Technologies", icon: "⚡" },
    { value: "100%", label: "Dedication", icon: "🎯" },
  ];

  const highlights = [
    { title: "Clean Code", desc: "Writing maintainable, scalable solutions", icon: "✨" },
    { title: "Problem Solver", desc: "Turning complex challenges into simple solutions", icon: "🧩" },
    { title: "Fast Learner", desc: "Quickly adapting to new technologies", icon: "📚" },
    { title: "Team Player", desc: "Collaborating effectively to achieve goals", icon: "🤝" },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#6366f1]/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#ec4899]/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-[#818cf8] bg-[#6366f1]/10 rounded-full border border-[#6366f1]/20">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Get to Know Me
            </h2>
          </motion.div>

          {/* Main Content - Text Only */}
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto text-center mb-16">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              Crafting Digital Experiences with{" "}
              <span className="gradient-text">Passion & Precision</span>
            </h3>

            <div className="space-y-6 text-lg text-[#9ca3af] leading-relaxed">
              <p>
                Hello! I&apos;m <span className="text-white font-semibold">Jwolan Gurung</span>, a dedicated software developer with a
                passion for creating elegant, efficient, and user-centric applications. My journey in tech started with curiosity
                and has evolved into a fulfilling career building solutions that matter.
              </p>
              <p>
                I specialize in <span className="text-[#22d3ee]">full-stack development</span>, with expertise in modern JavaScript
                frameworks and backend technologies. I believe in writing clean, maintainable code and staying updated with the
                latest industry trends and best practices.
              </p>
              <p>
                When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source projects, or
                sharing knowledge with the developer community. I&apos;m always excited to take on new challenges and collaborate
                on innovative projects.
              </p>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -5 }}
                className="group p-6 bg-[#12121a]/80 backdrop-blur-sm border border-[#1e1e2e] rounded-2xl hover:border-[#6366f1]/50 transition-all duration-300"
              >
                <motion.span 
                  className="text-4xl block mb-4"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {item.icon}
                </motion.span>
                <h4 className="text-lg font-semibold text-white mb-2 group-hover:gradient-text transition-all">{item.title}</h4>
                <p className="text-sm text-[#9ca3af]">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats with cool design */}
          <motion.div variants={containerVariants} className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#6366f1]/5 via-[#8b5cf6]/5 to-[#ec4899]/5 rounded-3xl" />
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl border border-[#1e1e2e]">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="text-center group"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 200 }}
                    className="inline-block mb-3"
                  >
                    <span className="text-3xl">{stat.icon}</span>
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
                    className="block text-4xl md:text-5xl font-bold gradient-text mb-2"
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-[#9ca3af] text-sm">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="mt-12 text-center">
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-[#6366f1]/30 transition-all duration-300"
            >
              <span>Let&apos;s Work Together</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
