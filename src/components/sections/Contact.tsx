"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Send, Linkedin, Github, Mail, MessageCircle, MapPin, CheckCircle, AlertCircle } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/lib/data";

type FormState = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");

    // ─── Option A: mailto fallback (always works, no API key needed) ──────
    // Opens the user's email client with a pre-filled message.
    // Comment this block and use Option B for a fully automated form.
    const subject = encodeURIComponent(`Contato via portfólio – ${form.name}`);
    const body = encodeURIComponent(
      `Olá Felipe,\n\nMeu nome é ${form.name} (${form.email}).\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setState("success");
    setForm({ name: "", email: "", message: "" });

    // ─── Option B: EmailJS (uncomment + configure) ────────────────────────
    // Install: npm install @emailjs/browser
    // Configure at https://emailjs.com and replace the IDs below.
    //
    // try {
    //   const emailjs = (await import("@emailjs/browser")).default;
    //   await emailjs.sendForm(
    //     "YOUR_SERVICE_ID",
    //     "YOUR_TEMPLATE_ID",
    //     formRef.current!,
    //     "YOUR_PUBLIC_KEY"
    //   );
    //   setState("success");
    //   setForm({ name: "", email: "", message: "" });
    // } catch (err) {
    //   console.error(err);
    //   setState("error");
    // }
  };

  const contactLinks = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}`, color: "#00D9FF" },
    { icon: Linkedin, label: "linkedin.com/in/teodorotech", href: profile.linkedin, color: "#007BFF" },
    { icon: MessageCircle, label: "WhatsApp", href: profile.whatsapp, color: "#00FFB3" },
    { icon: Github, label: "github.com/teodorotech", href: profile.github, color: "#94A3B8" },
    { icon: MapPin, label: profile.location, href: "#", color: "#94A3B8" },
  ];

  return (
    <section id="contato" className="section-padding relative">
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contato"
          title="Vamos"
          highlight="conversar?"
          description="Aberto a novas oportunidades, projetos e colaborações técnicas. Entre em contato."
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-mono text-[#94A3B8] mb-2">
                  Nome *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  className="w-full glass border border-[#1E2D4A] rounded-xl px-4 py-3 text-white placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#00D9FF]/50 focus:ring-1 focus:ring-[#00D9FF]/30 transition-all bg-transparent"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-mono text-[#94A3B8] mb-2">
                  E-mail *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="w-full glass border border-[#1E2D4A] rounded-xl px-4 py-3 text-white placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#00D9FF]/50 focus:ring-1 focus:ring-[#00D9FF]/30 transition-all bg-transparent"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-mono text-[#94A3B8] mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Descreva sua proposta, projeto ou dúvida..."
                  className="w-full glass border border-[#1E2D4A] rounded-xl px-4 py-3 text-white placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#00D9FF]/50 focus:ring-1 focus:ring-[#00D9FF]/30 transition-all bg-transparent resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={state === "sending"}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#007BFF] to-[#00D9FF] text-white shadow-glow hover:shadow-glow-lg hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {state === "sending" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Entrar em Contato
                  </>
                )}
              </button>

              {/* Feedback */}
              {state === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-[#00FFB3] text-sm bg-[#00FFB3]/10 border border-[#00FFB3]/20 rounded-xl px-4 py-3"
                >
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  Mensagem preparada! Seu cliente de e-mail foi aberto.
                </motion.div>
              )}
              {state === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  Erro ao enviar. Tente por e-mail diretamente.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="glass border-glow rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Disponível para oportunidades
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                Buscando posições como Analista de Redes, NOC, Infraestrutura
                ou Cybersegurança. Também aceito projetos freelance e consultorias técnicas.
              </p>

              <div className="space-y-3">
                {contactLinks.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/4 transition-colors group"
                  >
                    <div
                      className="p-2 rounded-lg"
                      style={{ background: `${color}15` }}
                    >
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <span className="text-sm text-[#94A3B8] group-hover:text-white transition-colors truncate">
                      {label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="glass-bright rounded-xl p-4 flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FFB3] opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00FFB3]" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Disponível agora</p>
                <p className="text-xs text-[#94A3B8]">Resposta em até 24h</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
