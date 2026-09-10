"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { portfolioData } from "@/lib/portfolio-data"
import { Cpu, Code, Palette, Network } from "lucide-react"

const categoryIcons: Record<string, React.ReactNode> = {
  "Embedded System & IoT": <Cpu className="w-6 h-6" />,
  "Computer Networks & Web": <Network className="w-6 h-6" />,
  "Programming & Dashboard": <Code className="w-6 h-6" />,
  "Design & Communication": <Palette className="w-6 h-6" />,
}

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="keahlian" className="py-24 relative bg-slate-50/60" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-slate-50/60" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">Keahlian</span> Saya
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {Object.entries(portfolioData.skills).map(([category, skills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/50 transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary/15 transition-all">
                  {categoryIcons[category]}
                </div>
                <h3 className="font-semibold text-lg text-foreground">{category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.2 + skillIndex * 0.05 }}
                    className="px-3 py-1.5 text-sm rounded-lg border border-border bg-white text-slate-700 shadow-sm hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Focus Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground mb-4">Area Fokus Utama</p>
          <div className="flex flex-wrap justify-center gap-3">
            {portfolioData.identity.focus.map((focus) => (
              <span
                key={focus}
                className="px-4 py-2 rounded-full border border-primary/50 text-primary text-sm font-medium shadow-sm hover:bg-primary/10 transition-all"
              >
                {focus}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
