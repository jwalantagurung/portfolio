"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "React", icon: "⚛️", color: "#61DAFB" },
      { name: "Next.js", icon: "▲", color: "#ffffff" },
      { name: "TypeScript", icon: "📘", color: "#3178C6" },
      { name: "Tailwind CSS", icon: "🎨", color: "#06B6D4" },
      { name: "JavaScript", icon: "💛", color: "#F7DF1E" },
      { name: "HTML/CSS", icon: "🌐", color: "#E34F26" },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js", icon: "💚", color: "#339933" },
      { name: "Express", icon: "🚂", color: "#ffffff" },
      { name: "Python", icon: "🐍", color: "#3776AB" },
      { name: "PostgreSQL", icon: "🐘", color: "#4169E1" },
      { name: "MongoDB", icon: "🍃", color: "#47A248" },
      { name: "REST APIs", icon: "🔌", color: "#FF6B6B" },
    ],
  },
  {
    title: "Tools & Others",
    icon: "🛠️",
    skills: [
      { name: "Git", icon: "📦", color: "#F05032" },
      { name: "Docker", icon: "🐳", color: "#2496ED" },
      { name: "VS Code", icon: "💻", color: "#007ACC" },
      { name: "Figma", icon: "🎨", color: "#F24E1E" },
      { name: "Linux", icon: "🐧", color: "#FCC624" },
      { name: "AWS", icon: "☁️", color: "#FF9900" },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-[#818cf8] bg-[#6366f1]/10 rounded-full border border-[#6366f1]/20">
              My Skills
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Technologies I Work With</h2>
            <p className="max-w-2xl mx-auto text-[#9ca3af]">A collection of tools and technologies I use to bring ideas to life</p>
          </motion.div>

          <div className="space-y-12">
            {skillCategories.map((category) => (
              <motion.div key={category.title} variants={itemVariants}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-[#6366f1]/50 to-transparent" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {category.skills.map((skill) => (
                    <motion.div key={skill.name} whileHover={{ scale: 1.05, y: -5 }} className="group relative">
                      <div className="relative p-4 bg-[#12121a] border border-[#1e1e2e] rounded-xl overflow-hidden transition-all duration-300 group-hover:border-[#6366f1]/50">
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity" style={{ background: `radial-gradient(circle at center, ${skill.color} 0%, transparent 70%)` }} />
                        <div className="relative z-10 flex flex-col items-center gap-3">
                          <span className="text-3xl">{skill.icon}</span>
                          <span className="text-sm font-medium text-[#9ca3af] group-hover:text-white transition-colors">{skill.name}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-16 text-center">
            <p className="text-[#9ca3af] mb-6">...and always learning more!</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Rust", "GraphQL", "Web3", "AI/ML"].map((tech) => (
                <span key={tech} className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-[#6366f1]/20 to-[#ec4899]/20 text-white rounded-full border border-[#6366f1]/30">{tech} ✨</span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
