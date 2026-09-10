"use client"

import { motion } from "framer-motion"
import { portfolioData } from "@/lib/portfolio-data"
import { Heart } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./icons"

export function Footer() {
  const { identity } = portfolioData
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 border-t border-border relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
              <span className="text-primary font-bold text-lg">A</span>
            </div>
            <div>
              <p className="font-semibold text-foreground">{identity.name}</p>
              <p className="text-xs text-muted-foreground">Teknik Elektro • IT Del</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={`https://github.com/${identity.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-border hover:border-primary hover:bg-primary/5 hover:shadow-sm transition-all"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </a>
            <a
              href={`https://linkedin.com/in/${identity.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-border hover:border-primary hover:bg-primary/5 hover:shadow-sm transition-all"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </a>
          </div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-muted-foreground flex items-center gap-1"
          >
            © {currentYear} • Dibuat dengan <Heart className="w-4 h-4 text-destructive inline" /> di Danau Toba
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
