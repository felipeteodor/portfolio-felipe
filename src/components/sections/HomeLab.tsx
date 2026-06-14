"use client";

import { motion } from "framer-motion";
import { Server, Shield, Terminal, Monitor, Router, Bug, Activity, BarChart2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { labDevices } from "@/lib/data";

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Server, Shield, Terminal, Monitor, Router, Bug, Activity, BarChart2,
};

export function HomeLab() {
  return (
    <section id="homelab" className="section-padding relative">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[400px] bg-[#007BFF]/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Laboratório"
          title="Home Lab"
          highlight="& Ambiente de Estudos"
          description="Ambiente virtualizado para estudos práticos, testes de configurações e aprendizado contínuo."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Network topology diagram */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <NetworkDiagram />
          </motion.div>

          {/* Device cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid sm:grid-cols-2 gap-3"
          >
            {labDevices.map((device, i) => {
              const Icon = iconMap[device.icon] ?? Server;
              return (
                <motion.div
                  key={device.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="glass border-glow rounded-xl p-4 hover:border-[#00D9FF]/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-[#00D9FF]/10 group-hover:bg-[#00D9FF]/15 transition-colors">
                      <Icon className="w-4 h-4 text-[#00D9FF]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{device.name}</p>
                      <p className="text-xs text-[#00D9FF] font-mono mt-0.5">{device.type}</p>
                      {device.specs && (
                        <p className="text-xs text-[#94A3B8] mt-1">{device.specs}</p>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FFB3] opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00FFB3]" />
                    </span>
                    <span className="text-xs text-[#94A3B8] font-mono">online</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function NetworkDiagram() {
  return (
    <div className="glass border-glow rounded-2xl p-6 font-mono text-xs">
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#1E2D4A]">
        <span className="text-[#00D9FF] font-bold tracking-widest text-sm">NETWORK TOPOLOGY</span>
        <div className="ml-auto flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
      </div>

      {/* ASCII-art style topology */}
      <pre className="text-[#94A3B8] leading-relaxed overflow-x-auto text-[11px]">
{`
  ┌─────────────────────────────┐
  │     PROXMOX VE HOST         │
  │   (Hypervisor - 8c/32GB)    │
  └──────────┬──────────────────┘
             │
    ┌─────────┴─────────┐
    │                   │
    ▼                   ▼
┌────────────┐    ┌─────────────┐
│  pfSense   │    │ MikroTik CHR│
│  Firewall  │    │   Router    │
│  VLAN GW   │    │  BGP/OSPF   │
└─────┬──────┘    └──────┬──────┘
      │                  │
  ┌───┴──────────────────┘
  │
  ├──→ Ubuntu Server (Serviços)
  │      └── Zabbix + Grafana
  │      └── DNS/DHCP (BIND9)
  │
  ├──→ Windows Server 2022
  │      └── Active Directory
  │      └── DNS / DHCP
  │
  ├──→ Kali Linux (Pentest)
  │      └── Nmap, Wireshark
  │      └── Metasploit
  │
  └──→ Docker Host
         └── Grafana
         └── Portainer
         └── Services
`}
      </pre>

      <div className="mt-4 pt-4 border-t border-[#1E2D4A] grid grid-cols-3 gap-2 text-xs">
        {[
          { label: "VMs ativas", value: "6", color: "#00FFB3" },
          { label: "Containers", value: "4", color: "#00D9FF" },
          { label: "VLANs", value: "5", color: "#007BFF" },
        ].map(({ label, value, color }) => (
          <div key={label} className="text-center">
            <div className="font-bold text-lg" style={{ color }}>{value}</div>
            <div className="text-[#94A3B8]">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
