'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, DollarSign, Images } from 'lucide-react'
import {
  allProjectsCombined,
  categories,
  destacadosIds,
  type FilterCategory,
  type Project,
} from '@/lib/projects-data'
import { ProjectModal } from '@/components/projects/project-modal'
import { cn } from '@/lib/utils'

const spring = { type: 'spring' as const, stiffness: 100, damping: 22 }

// Cards at these positions in the filtered list get a taller image — bento rhythm
function isTallCard(index: number) {
  return index % 7 === 0 || index % 7 === 4
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project
  index: number
  onOpen: (p: Project) => void
}) {
  const tall = isTallCard(index)

  return (
    <motion.article
      layout
      key={project.id}
      initial={{ opacity: 0, y: 44, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.95, filter: 'blur(6px)' }}
      whileHover={{
        y: -7,
        boxShadow: '0 28px 56px rgba(0,0,0,0.7), 0 0 0 1px rgba(16,185,129,0.3)',
        transition: { type: 'spring', stiffness: 320, damping: 20 },
      }}
      transition={{ ...spring, delay: (index % 3) * 0.07 }}
      className="bg-[#060606] group relative overflow-hidden cursor-pointer"
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      aria-label={`Ver detalles: ${project.nombre}`}
      onKeyDown={e => e.key === 'Enter' && onOpen(project)}
    >
      {/* ── Image ── */}
      <div className={cn('relative overflow-hidden', tall ? 'h-72' : 'h-52')}>
        <Image
          src={`/project_images/${project.imageFolder}/${project.imageFolder}_foto01.${project.imageExt}`}
          alt={project.nombre}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/6 transition-colors duration-300" />

        {/* Category */}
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
              ? 'bg-black/55 text-white/45'
              : 'bg-emerald-500/20 text-emerald-400'
          )}>
            {project.status}
          </span>
        </div>

        {/* Photo count */}
        {project.photoCount > 1 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 px-2 py-1">
            <Images size={10} className="text-white/45" />
            <span className="text-white/45 text-[10px] font-mono">{project.photoCount}</span>
          </div>
        )}
      </div>

      {/* ── Info ── */}
      <div className="p-5">
        <h3 className="text-white font-bold text-sm leading-snug mb-3 line-clamp-2 group-hover:text-emerald-400 transition-colors duration-200">
          {project.nombre}
        </h3>
        <div className="space-y-1.5">
          <p className="flex items-center gap-2 text-white/30 text-xs">
            <MapPin size={11} className="text-emerald-500/55 shrink-0" />
            <span className="truncate">{project.ubicacion.split(',')[0]}</span>
          </p>
          <p className="flex items-center gap-2 text-emerald-500/70 text-xs font-bold tabular-nums">
            <DollarSign size={11} className="shrink-0" />
            {project.importe}
          </p>
        </div>
      </div>

      {/* Bottom reveal line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
    </motion.article>
  )
}

export function ProyectosGallery() {
  const [active, setActive] = useState<FilterCategory>('TODOS')
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered = useMemo(() => {
    if (active === 'DESTACADOS') return allProjectsCombined.filter(p => destacadosIds.includes(p.id))
    if (active === 'TODOS') return allProjectsCombined
    return allProjectsCombined.filter(p => p.categoria === active)
  }, [active])

  return (
    <>
      {/* ──────────── Page Hero ──────────── */}
      <section className="pt-32 pb-14 bg-black border-b border-[#141414]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={spring}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-6 h-[2px] bg-emerald-500" />
              <span className="text-emerald-500 text-xs font-bold tracking-[0.32em] uppercase">
                Portafolio Completo
              </span>
            </div>

            <h1 className="font-black text-white uppercase leading-none tracking-tight mb-5 text-[clamp(48px,8vw,108px)]">
              45<br />
              <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-white bg-clip-text text-transparent">
                Proyectos.
              </span>
            </h1>

            <p className="text-white/40 text-base md:text-lg max-w-lg font-light leading-relaxed">
              Industrial, comercial, corporativo, residencial y eléctrico —
              cada obra ejecutada con el estándar CIMSA desde 2004.
            </p>
          </motion.div>

          {/* Mini stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.14 }}
            className="flex flex-wrap gap-6 mt-10 pt-10 border-t border-[#141414]"
          >
            {[
              { label: 'Industrial', count: allProjectsCombined.filter(p => p.categoria === 'INDUSTRIAL').length },
              { label: 'Comercial',  count: allProjectsCombined.filter(p => p.categoria === 'COMERCIAL').length },
              { label: 'Corporativo',count: allProjectsCombined.filter(p => p.categoria === 'CORPORATIVO').length },
              { label: 'Residencial',count: allProjectsCombined.filter(p => p.categoria === 'RESIDENCIAL').length },
              { label: 'Eléctrico', count: allProjectsCombined.filter(p => p.categoria === 'ELÉCTRICO').length },
            ].map(({ label, count }) => (
              <div key={label}>
                <span className="text-emerald-500 font-black text-2xl tabular-nums">{count}</span>
                <span className="text-white/30 text-xs font-medium tracking-widest uppercase ml-2">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ──────────── Sticky Filters ──────────── */}
      <div className="sticky top-16 z-30 bg-black/96 backdrop-blur-md border-b border-[#141414]">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat as FilterCategory)}
                className={cn(
                  'btn-shine text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 border transition-colors duration-200 cursor-pointer',
                  active === cat
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : 'border-[#1e1e1e] text-white/30 hover:border-emerald-500/35 hover:text-white/60'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-white/20 text-xs font-mono tabular-nums shrink-0">
            {filtered.length} / 45
          </span>
        </div>
      </div>

      {/* ──────────── Bento Grid ──────────── */}
      <section className="py-10 bg-[#050505] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#141414]"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onOpen={setSelected}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-40 text-center"
            >
              <p className="text-white/15 text-sm tracking-widest uppercase">
                Sin proyectos en esta categoría
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  )
}
