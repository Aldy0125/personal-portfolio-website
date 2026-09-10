"use client"

import { motion } from "framer-motion"
import { MapPin, ChevronDown, Download, Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./icons"
import { portfolioData } from "@/lib/portfolio-data"
import Image from "next/image"

export function HeroSection() {
  const { identity, hero } = portfolioData
  const highlightTags = hero.highlight.split(" • ")

  return (
    <section id="beranda" className="min-h-screen relative flex items-center justify-center overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_12%,_#F0F9FF_0%,_#F8FAFC_38%,_#FFFFFF_76%)]" />
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="absolute right-[-8rem] top-[-8rem] h-[28rem] w-[28rem] rounded-full border border-sky-100/70 opacity-60" />
      <div className="absolute right-[-4rem] top-[-4rem] h-[20rem] w-[20rem] rounded-full border border-sky-100/50 opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-slate-50/70" />

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative isolate order-2 md:order-2 md:col-span-5 w-full max-w-sm justify-self-center h-[28rem] lg:h-[34rem] rounded-3xl bg-gradient-to-br from-[#1E40AF] via-[#38BDF8] to-[#E0F2FE] p-px shadow-xl overflow-hidden"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#F8FAFC]">
              <div className="absolute inset-x-6 bottom-5 h-24 rounded-full bg-slate-300/40 blur-2xl" aria-hidden="true" />
              <Image
                src={identity.heroImage}
              alt={`${identity.name} profile portrait`}
              width={448}
              height={544}
              priority
              className="absolute -bottom-2 left-1/2 z-10 h-[108%] w-[108%] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_20px_28px_rgba(15,23,42,0.16)] [mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)]"
              />
            </div>
          </motion.div>

          {/* Content */}
          <div className="order-1 md:order-1 md:col-span-7 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center md:justify-start gap-2 mb-4"
            >
              <MapPin className="w-4 h-4 text-slate-700" />
              <span className="text-sm text-slate-700">{identity.location}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance tracking-tight"
            >
              <span className="relative text-foreground">
                {hero.headline}
                <span className="absolute -bottom-2 left-0 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-sky-400" aria-hidden="true" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg md:text-xl text-primary mb-4"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap justify-center md:justify-start gap-2 mb-6"
              aria-label="Core technical strengths"
            >
              {highlightTags.map((tag) => (
                <span key={tag} className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1E40AF] shadow-sm">
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-muted-foreground max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              {hero.description}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-8"
            >
              <a
                href="#proyek"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
              >
                Lihat Proyek
              </a>
              <a
                href="#kontak"
                className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-secondary/80 transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Hubungi Saya
              </a>
              <a
                href="#"
                className="px-6 py-3 text-muted-foreground hover:text-foreground transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
              <div className="flex items-center gap-2">
                <a
                  href={`https://github.com/${identity.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border bg-white/80 p-3 shadow-sm hover:border-primary hover:bg-primary/5 transition-all group"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
                <a
                  href={`https://linkedin.com/in/${identity.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border bg-white/80 p-3 shadow-sm hover:border-primary hover:bg-primary/5 transition-all group"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#tentang" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
