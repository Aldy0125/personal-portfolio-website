"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { portfolioData } from "@/lib/portfolio-data"
import { ExternalLink, X, Sparkles, Wrench, Lightbulb, CheckCircle2 } from "lucide-react"
import { GithubIcon } from "./icons"
import Image from "next/image"

type Project = (typeof portfolioData.projects)[0]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeFilter, setActiveFilter] = useState("Semua")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const featuredProject = portfolioData.projects.find((p) => p.featured)
  const otherProjects = portfolioData.projects.filter((p) => !p.featured)

  const filteredProjects = activeFilter === "Semua"
    ? otherProjects
    : otherProjects.filter((p) => p.category === activeFilter)

  return (
    <section id="proyek" className="py-24 relative bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">Proyek</span> Saya
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        {/* Featured Project - GeoSense AI */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Featured Project</span>
            </div>

            <div
              className="bg-card border border-border rounded-3xl overflow-hidden cursor-pointer group hover:border-primary/50 hover:shadow-md transition-all"
              onClick={() => setSelectedProject(featuredProject)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative aspect-video lg:aspect-auto lg:min-h-[400px] overflow-hidden">
                  <Image
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent lg:hidden" />
                </div>

                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <span className="text-xs text-accent font-mono mb-3">{featuredProject.categoryLabel}</span>
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {featuredProject.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredProject.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredProject.tech.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20 shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                    {featuredProject.tech.length > 6 && (
                      <span className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                        +{featuredProject.tech.length - 6} lainnya
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <button className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Lihat Detail
                    </button>
                    <a
                      href={`https://github.com/${portfolioData.identity.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg border border-border hover:border-primary hover:bg-primary/10 transition-all"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {portfolioData.projectFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-sm rounded-full transition-all ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-card border border-border rounded-2xl overflow-hidden cursor-pointer group hover:border-primary/50 hover:shadow-md transition-all"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-xs text-accent font-mono">{project.category}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded bg-secondary/50 text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-2 py-1 text-xs rounded bg-secondary/50 text-muted-foreground">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground py-12"
          >
            Tidak ada proyek dalam kategori ini.
          </motion.p>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-3xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-secondary/80 hover:bg-secondary text-foreground transition-colors"
          aria-label="Tutup"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative aspect-video w-full">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 -mt-20 relative">
          <span className="inline-block px-3 py-1 text-xs rounded-full bg-accent/20 text-accent font-mono mb-4">
            {project.categoryLabel}
          </span>

          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {project.title}
          </h2>

          <p className="text-muted-foreground mb-8 leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Problem */}
            <div className="p-5 rounded-xl bg-secondary/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-destructive/20 text-destructive">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground">Latar Belakang</h3>
              </div>
              <p className="text-sm text-muted-foreground">{project.problem}</p>
            </div>

            {/* Solution */}
            <div className="p-5 rounded-xl bg-secondary/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-accent/20 text-accent">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground">Solusi</h3>
              </div>
              <p className="text-sm text-muted-foreground">{project.solution}</p>
            </div>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Fitur Utama
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.features.map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1.5 text-sm rounded-lg bg-primary/10 text-primary border border-primary/20"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-8">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-accent" />
              Teknologi
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Role */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
            <h3 className="font-semibold text-foreground mb-2">Peran Saya</h3>
            <p className="text-muted-foreground">{project.role}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 mt-8">
            <a
              href={`https://github.com/${portfolioData.identity.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <GithubIcon className="w-4 h-4" />
              Lihat di GitHub
            </a>
            <button
              onClick={onClose}
              className="px-5 py-2.5 border border-border rounded-lg font-medium hover:bg-secondary/50 transition-all"
            >
              Tutup
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
