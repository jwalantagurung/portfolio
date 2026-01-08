"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart, checkout, and payment integration. Built with modern best practices for performance and SEO.",
    image: "🛒",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    github: "https://github.com",
    demo: "https://example.com",
    color: "#6366f1",
  },
  {
    title: "Task Management App",
    description: "A collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features.",
    image: "📋",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "https://github.com",
    demo: "https://example.com",
    color: "#22d3ee",
  },
  {
    title: "AI Chat Assistant",
    description: "An intelligent chatbot powered by OpenAI GPT, featuring context-aware conversations and custom knowledge base integration.",
    image: "🤖",
    tags: ["Python", "FastAPI", "OpenAI", "React"],
    github: "https://github.com",
    demo: "https://example.com",
    color: "#ec4899",
  },
  {
    title: "Portfolio Website",
    description: "A modern, animated portfolio website showcasing projects and skills with smooth animations and responsive design.",
    image: "🌐",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    github: "https://github.com",
    demo: "https://example.com",
    color: "#8b5cf6",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#6366f1]/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-[#818cf8] bg-[#6366f1]/10 rounded-full border border-[#6366f1]/20">
              My Projects
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Featured Work</h2>
            <p className="max-w-2xl mx-auto text-[#9ca3af]">Some of the projects I&apos;ve worked on recently</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative"
              >
                <div className="relative h-full p-6 bg-[#12121a] border border-[#1e1e2e] rounded-2xl overflow-hidden transition-all duration-500 group-hover:border-[#6366f1]/50">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, ${project.color} 0%, transparent 70%)` }} />
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <motion.span animate={{ scale: hoveredIndex === index ? 1.1 : 1 }} className="text-5xl">{project.image}</motion.span>
                      <div className="flex gap-2">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 text-[#9ca3af] hover:text-white hover:bg-[#1e1e2e] rounded-lg transition-all">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" /></svg>
                        </a>
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="p-2 text-[#9ca3af] hover:text-white hover:bg-[#1e1e2e] rounded-lg transition-all">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all">{project.title}</h3>
                    <p className="text-[#9ca3af] text-sm mb-4 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs font-medium text-[#818cf8] bg-[#6366f1]/10 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: hoveredIndex === index ? 1 : 0 }} className="absolute bottom-0 left-0 right-0 h-1 origin-left" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-12 text-center">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 text-white border border-[#6366f1]/50 rounded-full hover:bg-[#6366f1]/10 transition-all">
              View All Projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
