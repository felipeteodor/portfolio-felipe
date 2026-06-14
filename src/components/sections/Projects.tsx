"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Tag } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/lib/data";
import type { Project } from "@/types";

const categoryConfig: Record<Project["category"], { label: string; color: string }> = {
  network: { label: "Redes", color: "#00D9FF" },
  security: { label: "Segurança", color: "#00FFB3" },
  infra: { label: "Infraestrutura", color: "#007BFF" },
  cloud: { label: "Cloud", color: "#7C3AED" },
  automation: { label: "Automação", color: "#F59E0B" },
};

const filterOptions = [
  { label: "Todos", value: "all" },
  { label: "Redes", value: "network" },
  { label: "Segurança", value: "security" },
  { label: "Infraestrutura", value: "infra" },
  { label: "Cloud", value: "cloud" },
];

export function Projects() {
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all"
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projetos" className="section-padding relative">
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-[#00FFB3]/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfólio"
          title="Projetos"
          highlight="& Laboratórios"
          description="Implementações reais e laboratórios técnicos em redes, segurança e infraestrutura."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 border ${
                filter === opt.value
                  ? "bg-[#00D9FF]/10 text-[#00D9FF] border-[#00D9FF]/30 shadow-glow"
                  : "glass text-[#94A3B8] border-[#1E2D4A] hover:border-[#00D9FF]/20 hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const catCfg = categoryConfig[project.category];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="relative glass rounded-2xl border border-[#1E2D4A] hover:border-[#00D9FF]/30 transition-all duration-300 flex flex-col group overflow-hidden"
    >
      {/* Top accent bar */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${catCfg.color}, transparent)` }}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* Category badge */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full"
            style={{
              color: catCfg.color,
              background: `${catCfg.color}15`,
              border: `1px solid ${catCfg.color}30`,
            }}
          >
            {catCfg.label}
          </span>
          {project.featured && (
            <span className="text-xs font-mono text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 px-2 py-0.5 rounded-full">
              ★ Destaque
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-[#00D9FF] transition-colors leading-snug">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#94A3B8] leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mb-5">
          <div className="flex items-center gap-1.5 mb-2">
            <Tag className="w-3.5 h-3.5 text-[#94A3B8]" />
            <span className="text-xs text-[#94A3B8] font-mono">Stack</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-0.5 bg-white/4 border border-[#1E2D4A] text-[#94A3B8] rounded-md font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Result */}
        <div className="bg-[#00FFB3]/5 border border-[#00FFB3]/15 rounded-lg p-3 mb-5">
          <p className="text-xs font-mono text-[#00FFB3] mb-0.5">Resultado</p>
          <p className="text-xs text-[#94A3B8] leading-relaxed">{project.result}</p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-[#1E2D4A]">
          {project.githubUrl && project.githubUrl !== "#" && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              Código
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#00D9FF] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
