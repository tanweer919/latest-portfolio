"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Monitor, 
  Smartphone, 
  Server, 
  Database, 
  Brain, 
  Cloud, 
  Wrench 
} from "lucide-react";
import { skillCategories } from "@/app/data";

const categoryIcons: Record<string, React.ReactNode> = {
  "Frontend Development": <Monitor size={20} />,
  "Mobile Development": <Smartphone size={20} />,
  "Backend Development": <Server size={20} />,
  "Databases": <Database size={20} />,
  "AI & Machine Learning": <Brain size={20} />,
  "Cloud & DevOps": <Cloud size={20} />,
  "Testing & Tools": <Wrench size={20} />,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, rotateX: -10 },
  visible: { opacity: 1, y: 0, rotateX: 0 },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 md:py-32 bg-[var(--bg-secondary)]">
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
            Skills
          </motion.span>
          <h2 className="section-title">
            Tech Stack
          </h2>
          <p className="section-subtitle mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.name}
              variants={cardVariants}
              whileHover={{ 
                y: -6, 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className="glass-card p-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5">
                <motion.div 
                  className="p-2.5 rounded-lg bg-[var(--bg-tertiary)] text-accent"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  {categoryIcons[category.name] || <Wrench size={20} />}
                </motion.div>
                <h3 className="font-semibold text-lg">{category.name}</h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.1 + skillIndex * 0.03 + 0.2,
                    }}
                    whileHover={{ 
                      scale: 1.1, 
                      y: -2,
                      transition: { duration: 0.15 }
                    }}
                    className="skill-pill cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
