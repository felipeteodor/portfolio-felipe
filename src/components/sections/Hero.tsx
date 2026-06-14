"use client";

import { motion } from "framer-motion";
import { Download, Linkedin, Github, Mail, ArrowDown, Terminal } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      {/* Radial glow center */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#007BFF]/8 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-[#00D9FF]/5 rounded-full blur-3xl" />
      </div>

      {/* Floating particles */}
      <Particles />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Terminal eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 glass-bright px-4 py-2 rounded-full"
          >
            <Terminal className="w-4 h-4 text-[#00D9FF]" />
            <span className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase">
              Aberto a novas oportunidades
            </span>
            <span className="relative flex h-2 w-2 ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FFB3] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FFB3]" />
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight"
          >
            Luis Felipe
            <br />
            <span className="text-gradient-primary">Teodoro Marques</span>
          </motion.h1>

          {/* Dynamic type animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-4 font-mono text-lg sm:text-xl md:text-2xl text-[#94A3B8]"
          >
            <span className="text-[#00D9FF]">$ </span>
            <TypeAnimation
              sequence={[
                "Analista de Redes",
                2000,
                "Especialista em Infraestrutura",
                2000,
                "Profissional em Cybersegurança",
                2000,
                "Técnico em MikroTik",
                2000,
                "Analista NOC",
                2000,
              ]}
              wrapper="span"
              speed={45}
              repeat={Infinity}
              className="text-white font-semibold"
            />
            <span className="cursor-blink text-[#00D9FF]" />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed"
          >
            {profile.subtitle}
          </motion.p>

          {/* Location badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-4 flex items-center gap-1.5 text-sm text-[#94A3B8]"
          >
            <span className="text-[#00D9FF]">📍</span>
            {profile.location}
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm bg-gradient-to-r from-[#007BFF] to-[#00D9FF] text-white shadow-glow hover:shadow-glow-lg hover:scale-[1.02] transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              Baixar Currículo
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm border-glow glass text-white hover:border-[#00D9FF]/50 hover:text-[#00D9FF] transition-all duration-200"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm border-glow glass text-white hover:border-[#00D9FF]/50 hover:text-[#00D9FF] transition-all duration-200"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm border-glow glass text-white hover:border-[#00FFB3]/50 hover:text-[#00FFB3] transition-all duration-200"
            >
              <Mail className="w-4 h-4" />
              Contato
            </a>
          </motion.div>

          {/* Tech pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {["MikroTik", "Linux", "Zabbix", "Firewall", "VPN", "Windows Server", "Docker", "AWS"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono text-[#94A3B8] bg-white/4 border border-[#1E2D4A] rounded-full hover:border-[#00D9FF]/30 hover:text-[#00D9FF] transition-colors"
                >
                  {tech}
                </span>
              )
            )}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#94A3B8]"
      >
        <span className="text-xs font-mono tracking-wider">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="w-4 h-4 text-[#00D9FF]" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Floating particles component ────────────────────────────────────────────
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#00D9FF]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: 0.3,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
