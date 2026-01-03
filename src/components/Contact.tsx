"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Github, Linkedin, Copy, Check, Send, Sparkles } from "lucide-react";
import { personalInfo } from "@/app/data";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent-emerald)] opacity-[0.03] blur-[150px] rounded-full"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.03, 0.05, 0.03]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-container relative z-10" ref={ref}>
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <motion.span 
              className="text-accent text-sm font-semibold uppercase tracking-widest mb-4 flex items-center justify-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Sparkles size={14} />
              </motion.span>
              Contact
              <motion.span
                animate={{ rotate: [0, -15, 15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Sparkles size={14} />
              </motion.span>
            </motion.span>
            <h2 className="section-title mb-6">
              Let&apos;s Work Together
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
              I&apos;m currently open to new opportunities. Whether you have a project
              in mind or just want to chat, I&apos;d love to hear from you.
            </p>
          </motion.div>

          {/* Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="glass-card p-8 md:p-12"
          >
            {/* Email */}
            <div className="mb-8">
              <p className="text-[var(--text-secondary)] text-sm mb-3">
                Drop me an email at
              </p>
              <motion.button
                onClick={copyEmail}
                className="group inline-flex items-center gap-3 text-2xl md:text-3xl font-bold text-accent hover:text-[var(--accent-emerald-light)] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {personalInfo.email}
                <motion.span 
                  className="p-2 rounded-lg bg-[var(--bg-tertiary)] group-hover:bg-[var(--accent-emerald)] group-hover:text-[var(--bg-primary)] transition-all"
                  whileHover={{ rotate: 10 }}
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </motion.span>
              </motion.button>
              {copied && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-accent text-sm mt-2"
                >
                  Copied to clipboard!
                </motion.p>
              )}
            </div>

            {/* Divider */}
            <div className="divider my-8" />

            {/* Social Links */}
            <div className="flex justify-center gap-4">
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-semibold hover:bg-[var(--accent-emerald-light)] transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={18} />
                Send Email
              </motion.a>
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-all border border-[var(--border-subtle)]"
                aria-label="GitHub"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-all border border-[var(--border-subtle)]"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={20} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
