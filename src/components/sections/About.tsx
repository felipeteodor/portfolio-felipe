"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/lib/data";

const highlights = [
  { icon: Briefcase, label: "Cargo", value: "Técnico de Redes", color: "#00D9FF" },
  { icon: MapPin, label: "Localização", value: "Careaçu, MG – Brasil", color: "#007BFF" },
  { icon: GraduationCap, label: "Formação", value: "Sistemas de Informação (cursando)", color: "#00FFB3" },
  { icon: Award, label: "Empresa", value: "Careassunet", color: "#7C3AED" },
];

export function About() {
  return (
    <section id="sobre" className="section-padding relative">
      {/* Soft glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#007BFF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sobre mim"
          title="Quem sou"
          highlight="eu"
          align="left"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {profile.about.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-[#94A3B8] leading-relaxed text-base md:text-lg"
              >
                {paragraph}
              </p>
            ))}

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {highlights.map(({ icon: Icon, label, value, color }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass border-glow rounded-xl p-4 flex items-start gap-3"
                >
                  <div
                    className="mt-0.5 p-1.5 rounded-md"
                    style={{ background: `${color}15` }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <div>
                    <p className="text-xs text-[#94A3B8] font-mono">{label}</p>
                    <p className="text-sm text-white font-medium mt-0.5">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* NOC-style visual card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <NocCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function NocCard() {
  const metrics = [
    { label: "Uptime", value: "99.8%", color: "#00FFB3", ok: true },
    { label: "Latência Média", value: "4ms", color: "#00D9FF", ok: true },
    { label: "Hosts Monitorados", value: "50+", color: "#00D9FF", ok: true },
    { label: "Incidentes Ativos", value: "0", color: "#00FFB3", ok: true },
    { label: "Segurança", value: "ONLINE", color: "#00FFB3", ok: true },
    { label: "Backup", value: "OK", color: "#00FFB3", ok: true },
  ];

  return (
    <div className="relative glass border-glow rounded-2xl p-6 scanline font-mono">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1E2D4A]">
        <div className="flex items-center gap-2">
          <span className="text-[#00D9FF] text-sm font-bold tracking-widest">NOC DASHBOARD</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00FFB3] animate-pulse" />
          <span className="text-[#94A3B8] text-xs">ONLINE</span>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {metrics.map(({ label, value, color }) => (
          <div key={label} className="bg-[#050816]/60 rounded-lg p-3 border border-[#1E2D4A]">
            <div className="text-[#94A3B8] text-xs mb-1">{label}</div>
            <div className="font-bold text-lg" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Log lines */}
      <div className="space-y-1.5 text-xs text-[#94A3B8]">
        <div className="flex gap-2">
          <span className="text-[#00FFB3]">[OK]</span>
          <span>Firewall rules updated — 0 threats</span>
        </div>
        <div className="flex gap-2">
          <span className="text-[#00FFB3]">[OK]</span>
          <span>VPN tunnels: 3/3 active</span>
        </div>
        <div className="flex gap-2">
          <span className="text-[#00D9FF]">[INF]</span>
          <span>Zabbix: all hosts reachable</span>
        </div>
        <div className="flex gap-2">
          <span className="text-[#00FFB3]">[OK]</span>
          <span>Backup completed — no errors</span>
        </div>
        <div className="flex gap-2 opacity-50">
          <span className="text-[#00D9FF]">[INF]</span>
          <span className="cursor-blink">Waiting for events</span>
        </div>
      </div>
    </div>
  );
}
