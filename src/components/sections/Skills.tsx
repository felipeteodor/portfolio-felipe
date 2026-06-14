"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Network,
  Server,
  ShieldCheck,
  Cloud,
  Wrench,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillCategories } from "@/lib/data";

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Network,
  Server,
  ShieldCheck,
  Cloud,
  Wrench,
};

export function Skills() {
  const [active, setActive] = useState(skillCategories[0].id);

  const activeCategory = skillCategories.find((c) => c.id === active)!;

  return (
    <section id="habilidades" className="section-padding relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-[#00D9FF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Competências"
          title="Stack"
          highlight="Técnica"
          description="Habilidades consolidadas em redes, infraestrutura e segurança da informação."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon] ?? Network;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  active === cat.id
                    ? "text-white border-transparent shadow-glow"
                    : "glass text-[#94A3B8] border-[#1E2D4A] hover:border-[#00D9FF]/30 hover:text-white"
                }`}
                style={
                  active === cat.id
                    ? { background: `linear-gradient(135deg, ${cat.color}30, ${cat.color}10)`, borderColor: `${cat.color}50`, color: cat.color }
                    : {}
                }
              >
                <Icon className="w-4 h-4" />
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Skills panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="glass border-glow rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              {(() => {
                const Icon = iconMap[activeCategory.icon] ?? Network;
                return (
                  <div
                    className="p-2.5 rounded-xl"
                    style={{ background: `${activeCategory.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: activeCategory.color }} />
                  </div>
                );
              })()}
              <h3 className="font-display text-xl font-bold text-white">
                {activeCategory.title}
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {activeCategory.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white">{skill.name}</span>
                    {skill.level !== undefined && (
                      <span
                        className="text-xs font-mono font-semibold"
                        style={{ color: activeCategory.color }}
                      >
                        {skill.level}%
                      </span>
                    )}
                  </div>
                  {skill.level !== undefined && (
                    <div className="h-1.5 bg-[#050816] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${activeCategory.color}80, ${activeCategory.color})`,
                          boxShadow: `0 0 8px ${activeCategory.color}60`,
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
