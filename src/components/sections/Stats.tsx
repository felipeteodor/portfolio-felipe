"use client";

import { motion } from "framer-motion";
import { Calendar, FolderKanban, Award, Router, TicketCheck } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { stats } from "@/lib/data";

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Calendar,
  FolderKanban,
  Award,
  Router,
  TicketCheck,
};

const colors = ["#00D9FF", "#007BFF", "#00FFB3", "#7C3AED", "#F59E0B"];

export function Stats() {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background stripe */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF]/5 via-[#00D9FF]/5 to-[#00FFB3]/5" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat, i) => {
            const Icon = iconMap[stat.icon] ?? Calendar;
            const color = colors[i % colors.length];
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass border-glow rounded-2xl p-6 text-center flex flex-col items-center gap-3 hover:scale-[1.03] transition-transform duration-300"
              >
                <div
                  className="p-3 rounded-xl"
                  style={{ background: `${color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <div>
                  <div
                    className="font-display text-3xl font-bold"
                    style={{ color }}
                  >
                    <AnimatedCounter
                      end={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-1 font-mono">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
