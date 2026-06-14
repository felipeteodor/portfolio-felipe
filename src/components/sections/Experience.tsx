"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, CheckCircle2, TrendingUp } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experiencia" className="section-padding relative">
      <div className="absolute right-0 top-0 w-80 h-80 bg-[#007BFF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Trajetória"
          title="Experiência"
          highlight="Profissional"
          description="Histórico de atuação em ambientes de rede, infraestrutura e suporte técnico."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D9FF] via-[#007BFF]/50 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative pl-16"
              >
                {/* Dot */}
                <div className="absolute left-4 top-6 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-[#00D9FF] bg-[#050816] flex items-center justify-center">
                  {exp.current && (
                    <span className="w-2 h-2 rounded-full bg-[#00FFB3] animate-pulse" />
                  )}
                </div>

                {/* Card */}
                <div className="glass border-glow rounded-2xl p-6 border-glow-hover">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase className="w-4 h-4 text-[#00D9FF]" />
                        <h3 className="font-display text-lg font-bold text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="text-xs px-2 py-0.5 bg-[#00FFB3]/10 text-[#00FFB3] border border-[#00FFB3]/20 rounded-full font-mono">
                            Atual
                          </span>
                        )}
                      </div>
                      <p className="font-semibold text-[#00D9FF]">{exp.company}</p>
                      <div className="flex items-center gap-1.5 mt-1 text-sm text-[#94A3B8]">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#94A3B8] glass px-3 py-1.5 rounded-lg border border-[#1E2D4A] shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-[#94A3B8] text-sm mb-5 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Activities */}
                  <div className="mb-5">
                    <h4 className="text-xs font-mono font-semibold text-[#00D9FF] tracking-widest uppercase mb-3">
                      Atividades
                    </h4>
                    <ul className="space-y-2">
                      {exp.activities.map((act, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                          <CheckCircle2 className="w-4 h-4 text-[#007BFF] shrink-0 mt-0.5" />
                          {act}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Results */}
                  <div className="border-t border-[#1E2D4A] pt-4">
                    <h4 className="text-xs font-mono font-semibold text-[#00FFB3] tracking-widest uppercase mb-3">
                      Resultados
                    </h4>
                    <ul className="space-y-2">
                      {exp.results.map((res, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                          <TrendingUp className="w-4 h-4 text-[#00FFB3] shrink-0 mt-0.5" />
                          {res}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
