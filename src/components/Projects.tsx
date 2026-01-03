"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Sparkles } from "lucide-react";
import { projects } from "@/app/data";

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
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="section-container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <motion.span 
            className="text-accent text-sm font-semibold uppercase tracking-widest mb-4 block"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Projects
          </motion.span>
          <h2 className="section-title">
            Featured Work
          </h2>
          <p className="section-subtitle mx-auto">
            A selection of projects I&apos;ve built, from AI-powered platforms to mobile apps
          </p>
        </motion.div>

        {/* Projects Grid - Bento Style */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className={`group glass-card glass-card-hover p-6 flex flex-col cursor-pointer ${
                project.featured ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Featured Badge */}
              {project.featured && (
                <motion.div 
                  className="flex items-center gap-2 text-gold text-xs font-semibold mb-4"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <motion.span
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  >
                    <Sparkles size={14} />
                  </motion.span>
                  Featured Project
                </motion.div>
              )}

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, techIndex) => (
                  <motion.span 
                    key={tech} 
                    className="skill-pill text-xs"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.1 + techIndex * 0.05 + 0.4 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-subtle)]">
                <motion.button 
                  className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-accent transition-colors"
                  whileHover={{ x: 2 }}
                >
                  <Github size={16} />
                  Code
                </motion.button>
                <motion.button 
                  className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-accent transition-colors"
                  whileHover={{ x: 2 }}
                >
                  <ExternalLink size={16} />
                  Live Demo
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
