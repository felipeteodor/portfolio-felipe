"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink, Clock, Lightbulb } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certifications } from "@/lib/data";

const statusConfig = {
  active: {
    label: "Concluída",
    color: "#00FFB3",
    bgColor: "rgba(0,255,179,0.08)",
    borderColor: "rgba(0,255,179,0.2)",
    icon: Award,
  },
  "in-progress": {
    label: "Em andamento",
    color: "#00D9FF",
    bgColor: "rgba(0,217,255,0.08)",
    borderColor: "rgba(0,217,255,0.2)",
    icon: Clock,
  },
  planned: {
    label: "Planejada",
    color: "#94A3B8",
    bgColor: "rgba(148,163,184,0.06)",
    borderColor: "rgba(148,163,184,0.15)",
    icon: Lightbulb,
  },
};

export function Certifications() {
  const active = certifications.filter((c) => c.status === "active");
  const inProgress = certifications.filter((c) => c.status === "in-progress");
  const planned = certifications.filter((c) => c.status === "planned");

  const groups = [
    { label: "Certificações Ativas", items: active },
    { label: "Em Andamento", items: inProgress },
    { label: "Planejadas", items: planned },
  ];

  return (
    <section id="certificacoes" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-full bg-gradient-to-b from-transparent via-[#00D9FF]/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credenciais"
          title="Certificações"
          highlight="& Formação"
          description="Credenciais técnicas conquistadas e em progresso na área de redes e segurança."
        />

        <div className="space-y-10">
          {groups.map(({ label, items }) =>
            items.length === 0 ? null : (
              <div key={label}>
                <h3 className="text-xs font-mono font-semibold text-[#94A3B8] tracking-[0.2em] uppercase mb-5">
                  {label}
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((cert, i) => {
                    const cfg = statusConfig[cert.status];
                    const Icon = cfg.icon;
                    return (
                      <motion.div
                        key={cert.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: i * 0.07 }}
                        className="relative glass rounded-xl p-5 border border-glow-hover flex flex-col gap-3 group"
                        style={{ borderColor: cfg.borderColor }}
                      >
                        {/* Glow top line */}
                        <div
                          className="absolute top-0 left-4 right-4 h-px rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                          style={{ background: cfg.color }}
                        />

                        <div className="flex items-start justify-between">
                          <div
                            className="p-2 rounded-lg"
                            style={{ background: cfg.bgColor }}
                          >
                            <Icon className="w-5 h-5" style={{ color: cfg.color }} />
                          </div>

                          {cert.credentialUrl && cert.credentialUrl !== "#" && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-md text-[#94A3B8] hover:text-[#00D9FF] hover:bg-[#00D9FF]/5 transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        <div>
                          <p className="font-semibold text-white text-sm leading-snug">
                            {cert.name}
                          </p>
                          <p className="text-xs text-[#94A3B8] mt-1">{cert.issuer}</p>
                        </div>

                        <div className="flex items-center justify-between mt-auto">
                          <span
                            className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full"
                            style={{ color: cfg.color, background: cfg.bgColor, border: `1px solid ${cfg.borderColor}` }}
                          >
                            {cfg.label}
                          </span>
                          {cert.date && (
                            <span className="text-xs text-[#94A3B8] font-mono">{cert.date}</span>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
