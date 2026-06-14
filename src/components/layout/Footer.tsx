"use client";

import { Linkedin, Github, Mail, MessageCircle, FileText, Shield } from "lucide-react";
import { profile } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
    { icon: Github, label: "GitHub", href: profile.github },
    { icon: Mail, label: "E-mail", href: `mailto:${profile.email}` },
    { icon: MessageCircle, label: "WhatsApp", href: profile.whatsapp },
    { icon: FileText, label: "Currículo", href: profile.resumeUrl },
  ];

  return (
    <footer className="relative border-t border-[#1E2D4A] bg-[#050816]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#007BFF] to-[#00D9FF] flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-mono font-bold text-white">
              Felipe<span className="text-[#00D9FF]">.tech</span>
            </span>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {links.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex items-center gap-1.5 px-3 py-2 rounded-md text-[#94A3B8] hover:text-[#00D9FF] hover:bg-[#00D9FF]/5 transition-all duration-200 text-sm"
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </a>
            ))}
          </div>

          {/* Status dot */}
          <div className="flex items-center gap-2 text-sm text-[#94A3B8]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FFB3] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FFB3]" />
            </span>
            Disponível para novas oportunidades
          </div>

          {/* Copyright */}
          <p className="text-xs text-[#94A3B8]/60 text-center">
            © {year} Luis Felipe Teodoro Marques · Analista de Redes, Infraestrutura e Cybersegurança
            <br />
            Construído com Next.js 15, TypeScript e Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
