"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { techStack } from "@/lib/data";

export function TechStack() {
  // Duplicate for seamless scroll effect
  const items = [...techStack, ...techStack];

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tecnologias"
          title="Stack"
          highlight="Completa"
          description="Ferramentas e plataformas do dia a dia — de equipamentos físicos a cloud."
        />
      </div>

      {/* Scrolling marquee */}
      <div className="relative">
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[#050816] to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[#050816] to-transparent" />

        <motion.div
          className="flex gap-4"
          animate={{ x: [0, -50 * techStack.length] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ width: "max-content" }}
        >
          {items.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="flex-none glass border-glow rounded-xl px-5 py-4 flex items-center gap-3 hover:border-[#00D9FF]/40 transition-colors group"
              style={{ minWidth: "160px" }}
            >
              <span className="text-2xl">{tech.icon}</span>
              <span className="text-sm font-medium text-[#94A3B8] group-hover:text-white transition-colors whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Static grid for larger screens */}
      <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-4 xl:grid-cols-8 gap-3">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass border-glow rounded-xl p-4 flex flex-col items-center gap-2 cursor-default group"
            >
              <span className="text-2xl">{tech.icon}</span>
              <span className="text-xs font-mono text-[#94A3B8] group-hover:text-[#00D9FF] transition-colors text-center">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
