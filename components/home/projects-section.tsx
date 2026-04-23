'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, MapPin, DollarSign } from 'lucide-react'
import { allProjects, categories, destacadosIds, type FilterCategory, type Project } from '@/lib/projects-data'
import { ProjectModal } from '@/components/projects/project-modal'
import { cn } from '@/lib/utils'

const spring = { type: 'spring' as const, stiffness: 100, damping: 22 }

export function ProjectsSection() {
  const [active, setActive] = useState<FilterCategory>('DESTACADOS')
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered =
    active === 'DESTACADOS' ? allProjects.filter(p => destacadosIds.includes(p.id))
    : active === 'TODOS' ? allProjects
    : allProjects.filter(p => p.categoria === active)

  return (
    <>
      <section className="py-24 bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px 0px' }}
            transition={spring}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="block w-6 h-[2px] bg-emerald-500" />
                <span className="text-emerald-500 text-xs font-bold tracking-[0.28em] uppercase">
                  Portafolio
                </span>
              </div>
              <h2 className="text-[var(--foreground)] font-black text-3xl md:text-5xl uppercase tracking-tight leading-none">
                45 Proyectos.<br />
                <span className="text-[var(--muted-foreground)]">Un solo estándar.</span>
              </h2>
            </div>
            <Link
              href="/clientes-proyectos"
              className="flex items-center gap-2 text-emerald-500 hover:text-emerald-400 text-sm font-bold tracking-widest uppercase transition-colors group cursor-pointer"
            >
              Ver todos
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px 0px' }}
            transition={{ ...spring, delay: 0.08 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat as FilterCategory)}
                className={cn(
                  'btn-shine text-xs font-bold tracking-widest uppercase px-4 py-2 border transition-colors duration-200 cursor-pointer',
                  active === cat
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : 'border-[var(--border)] text-[var(--muted-foreground)] hover:border-emerald-500/40 hover:text-[var(--foreground)]'
                )}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)]"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  whileHover={{
                    y: -6,
                    boxShadow: '0 24px 48px rgba(0,0,0,0.3), 0 0 0 1px rgba(16,185,129,0.25)',
                    transition: { type: 'spring', stiffness: 300, damping: 20 },
                  }}
                  exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ ...spring, delay: (i % 3) * 0.08 }}
                  className="bg-[var(--card)] group relative overflow-hidden cursor-pointer"
                  onClick={() => setSelected(project)}
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={`/project_images/${project.imageFolder}/${project.imageFolder}_foto01.${project.imageExt}`}
                      alt={project.nombre}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/7 transition-colors duration-300" />

                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span className="bg-emerald-500 text-white text-[10px] font-black tracking-widest uppercase px-2 py-1">
                        {project.categoria}
                      </span>
                    </div>

                    {/* Status */}
                    <div className="absolute top-3 right-3">
                      <span className={cn(
                        'text-[10px] font-bold tracking-wider uppercase px-2 py-1',
                        project.status === 'Concluido'
                          ? 'bg-black/50 text-white/70'
                          : 'bg-emerald-500/20 text-emerald-400'
                      )}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <h3 className="text-[var(--foreground)] font-bold text-sm leading-snug mb-3 line-clamp-2 group-hover:text-emerald-500 transition-colors duration-200">
                      {project.nombre}
                    </h3>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[var(--muted-foreground)] text-xs">
                        <MapPin size={11} className="text-emerald-500/60 shrink-0" />
                        <span className="truncate">{project.ubicacion.split(',')[0]}</span>
                      </div>
                      <div className="flex items-center gap-2 text-emerald-500/75 text-xs font-bold">
                        <DollarSign size={11} className="shrink-0" />
                        {project.importe}
                      </div>
                    </div>
                  </div>

                  {/* Bottom reveal line */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Footer CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px 0px' }}
            transition={spring}
            className="flex justify-center mt-14"
          >
            <Link
              href="/contacto"
              className="btn-shine btn-glow-ghost inline-flex items-center gap-2 border border-[var(--border)] hover:border-emerald-500/60 text-[var(--muted-foreground)] hover:text-emerald-500 font-bold tracking-widest uppercase text-xs px-8 py-4 transition-all duration-200 cursor-pointer"
            >
              ¿Tienes un proyecto? Hablemos
              <ArrowRight size={14} />
            </Link>
          </motion.div>

        </div>
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  )
}
