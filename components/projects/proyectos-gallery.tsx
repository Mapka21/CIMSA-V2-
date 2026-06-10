'use client'

import { useState, useMemo, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  allProjectsCombined,
  categories,
  destacadosIds,
  type FilterCategory,
  type Project,
} from '@/lib/projects-data'
import { ProjectModal } from '@/components/projects/project-modal'
import { cn } from '@/lib/utils'

// ── Constants ─────────────────────────────────────────────────────────────────
const EASE   = [0.32, 0.72, 0, 1] as const
const SPRING = { type: 'spring' as const, stiffness: 90, damping: 22 }

const CAT_COUNTS = [
  { label: 'Industrial',  key: 'INDUSTRIAL'  },
  { label: 'Comercial',   key: 'COMERCIAL'   },
  { label: 'Corporativo', key: 'CORPORATIVO' },
  { label: 'Residencial', key: 'RESIDENCIAL' },
  { label: 'Eléctrico',   key: 'ELÉCTRICO'   },
] as const

// ── Bento rhythm: wide card every 5th starting at 0 ──────────────────────────
function isWideCard(i: number) { return i % 5 === 0 }
function isTallCard(i: number) { return i % 5 === 2 }

// ── Category pill ─────────────────────────────────────────────────────────────
function CategoryPill({ cat, active, onClick }: {
  cat: string; active: boolean; onClick: () => void
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      className={cn(
        'relative px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase',
        'transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer',
        active
          ? 'text-white'
          : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
      )}
    >
      {active && (
        <motion.span
          layoutId="filter-pill"
          className="absolute inset-0 rounded-full bg-[var(--primary)]"
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        />
      )}
      <span className="relative z-10">{cat}</span>
    </motion.button>
  )
}

// ── Project Card ──────────────────────────────────────────────────────────────
function ProjectCard({ project, index, onOpen }: {
  project: Project; index: number; onOpen: (p: Project) => void
}) {
  const wide = isWideCard(index)
  const tall = isTallCard(index)
  const imgH = tall ? 'h-80' : wide ? 'h-64' : 'h-56'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
      transition={{ ...SPRING, delay: (index % 4) * 0.06 }}
      onClick={() => onOpen(project)}
      onKeyDown={e => e.key === 'Enter' && onOpen(project)}
      role="button"
      tabIndex={0}
      aria-label={`Ver detalles: ${project.nombre}`}
      className={cn(
        'group relative cursor-pointer',
        wide && 'sm:col-span-2'
      )}
    >
      {/* ── Double-Bezel outer shell ── */}
      <div className="p-1.5 rounded-[1.75rem] bg-[var(--surface)] border border-[var(--border)] h-full
                      transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]
                      group-hover:border-[var(--primary)]/40
                      group-hover:shadow-[0_24px_64px_var(--glow-primary),0_0_0_1px_var(--primary)/20]">

        {/* ── Inner core ── */}
        <div className="rounded-[calc(1.75rem-0.375rem)] overflow-hidden bg-[var(--card)] h-full flex flex-col
                        shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">

          {/* Image */}
          <div className={cn('relative overflow-hidden shrink-0', imgH)}>
            <Image
              src={`/project_images/${project.imageFolder}/${project.imageFolder}_foto01.${project.imageExt}`}
              alt={project.nombre}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.05]"
            />
            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            {/* Hover tint */}
            <div className="absolute inset-0 bg-[var(--primary)]/0 group-hover:bg-[var(--primary)]/8
                            transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]" />

            {/* Category badge */}
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                               bg-[var(--primary)]/90 backdrop-blur-sm
                               text-white text-[9px] font-semibold tracking-[0.16em] uppercase">
                {project.categoria}
              </span>
            </div>

            {/* Status */}
            <div className="absolute top-4 right-4">
              <span className={cn(
                'inline-flex items-center px-2.5 py-1 rounded-full backdrop-blur-sm',
                'text-[9px] font-semibold tracking-[0.12em] uppercase',
                project.status === 'Concluido'
                  ? 'bg-black/50 text-white/50'
                  : 'bg-[var(--primary)]/20 text-[var(--primary-light)] border border-[var(--primary)]/30'
              )}>
                {project.status}
              </span>
            </div>

            {/* Photo count */}
            {project.photoCount > 1 && (
              <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm
                              px-2 py-1 rounded-full">
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" className="text-white/50">
                  <rect x="0.5" y="2.5" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="0.8"/>
                  <rect x="2.5" y="0.5" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="0.8"/>
                </svg>
                <span className="text-white/50 text-[9px] font-mono">{project.photoCount}</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col flex-1 p-5">
            <h3 className="text-[var(--foreground)] font-bold text-sm leading-snug mb-3
                           line-clamp-2 group-hover:text-[var(--primary-light)]
                           transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
              {project.nombre}
            </h3>

            <div className="mt-auto flex items-end justify-between gap-3">
              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-[var(--muted-foreground)] text-[11px]">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-[var(--primary)]/60 shrink-0">
                    <path d="M5 1C3.34 1 2 2.34 2 4c0 2.5 3 5 3 5s3-2.5 3-5c0-1.66-1.34-3-3-3zm0 4a1 1 0 110-2 1 1 0 010 2z" fill="currentColor"/>
                  </svg>
                  <span className="truncate">{project.ubicacion.split(',')[0]}</span>
                </p>
                <p className="flex items-center gap-1.5 text-[var(--primary-light)] text-[11px] font-semibold tabular-nums">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
                    <path d="M5 1v8M7 2.5H4a1.5 1.5 0 000 3h2a1.5 1.5 0 010 3H2.5" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
                  </svg>
                  {project.importe}
                </p>
              </div>

              {/* Arrow reveal on hover */}
              <motion.div
                className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center
                           text-[var(--muted-foreground)] group-hover:border-[var(--primary)]/50
                           group-hover:text-[var(--primary-light)] group-hover:bg-[var(--primary)]/8
                           transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shrink-0"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                     className="transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]
                                group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </motion.article>
  )
}

// ── Main Gallery ──────────────────────────────────────────────────────────────
export function ProyectosGallery() {
  const [active, setActive]     = useState<FilterCategory>('TODOS')
  const [selected, setSelected] = useState<Project | null>(null)

  const heroRef = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 400], [0, 80])

  const filtered = useMemo(() => {
    if (active === 'DESTACADOS') return allProjectsCombined.filter(p => destacadosIds.includes(p.id))
    if (active === 'TODOS')      return allProjectsCombined
    return allProjectsCombined.filter(p => p.categoria === active)
  }, [active])

  return (
    <>
      {/* ══════════════════════════════════════
          HERO — Editorial Split
          ══════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-[50dvh] flex items-end overflow-hidden
                                         bg-[var(--background)] pt-28 pb-16">

        {/* Radial glow */}
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse 60% 80% at 10% 50%, var(--glow-primary-soft) 0%, transparent 70%)' }} />

        {/* Accent line left */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
          className="absolute left-0 top-0 bottom-0 w-[2px] origin-top"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--primary) 40%, var(--primary-light), transparent)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-end">

            {/* Left typography */}
            <div>
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
                className="mb-7"
              >
                <span className="eyebrow">
                  <span className="accent-line" />
                  Portafolio Completo
                </span>
              </motion.div>

              {/* Headline mask reveal */}
              <div className="overflow-hidden mb-1">
                <motion.div
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
                  className="font-extrabold text-[var(--foreground)] leading-none tracking-tight"
                  style={{ fontSize: 'clamp(4rem, 10vw, 9rem)' }}
                >
                  45
                </motion.div>
              </div>

              <div className="overflow-hidden mb-8">
                <motion.div
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
                  className="text-gradient-green font-extrabold leading-none tracking-tight"
                  style={{ fontSize: 'clamp(4rem, 10vw, 9rem)' }}
                >
                  PROYECTOS.
                </motion.div>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
                className="text-[var(--muted-foreground)] text-base md:text-lg max-w-xl leading-relaxed"
              >
                Industrial, comercial, corporativo, residencial y eléctrico —
                cada obra ejecutada con el estándar CIMSA desde 2004.
              </motion.p>
            </div>

            {/* Right — Category stats bento */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
              className="hidden lg:flex flex-col gap-2 min-w-[180px]"
            >
              {CAT_COUNTS.map(({ label, key }) => {
                const count = allProjectsCombined.filter(p => p.categoria === key).length
                return (
                  <div key={label} className="p-1 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                    <div className="rounded-[calc(1rem-0.25rem)] bg-[var(--card)] px-4 py-3 flex items-center justify-between
                                    shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                      <span className="text-[var(--muted-foreground)] text-xs font-medium tracking-[0.1em] uppercase">{label}</span>
                      <span className="font-mono text-lg font-semibold text-[var(--primary-light)] tabular-nums">{count}</span>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* Mobile stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
            className="flex lg:hidden flex-wrap gap-3 mt-10 pt-8 border-t border-[var(--border)]"
          >
            {CAT_COUNTS.map(({ label, key }) => {
              const count = allProjectsCombined.filter(p => p.categoria === key).length
              return (
                <div key={label} className="flex items-baseline gap-1.5">
                  <span className="font-mono text-xl font-semibold text-[var(--primary-light)] tabular-nums">{count}</span>
                  <span className="text-[var(--muted-foreground)] text-[10px] font-medium tracking-[0.12em] uppercase">{label}</span>
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STICKY FILTERS — Glass pill bar
          ══════════════════════════════════════ */}
      <div className="sticky top-20 z-30">
        <div className="glass border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">

            <div className="flex items-center gap-1 flex-wrap">
              {categories.map(cat => (
                <CategoryPill
                  key={cat}
                  cat={cat}
                  active={active === cat}
                  onClick={() => setActive(cat as FilterCategory)}
                />
              ))}
            </div>

            {/* Counter */}
            <motion.span
              key={filtered.length}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="text-[var(--muted-foreground)] text-xs font-mono tabular-nums shrink-0"
            >
              {filtered.length} / {allProjectsCombined.length}
            </motion.span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          BENTO GRID
          ══════════════════════════════════════ */}
      <section className="py-16 bg-[var(--background)] min-h-[60dvh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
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
          </AnimatePresence>

          {/* Empty state */}
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center py-40 gap-4"
            >
              <div className="w-12 h-12 rounded-full border border-[var(--border)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[var(--muted-foreground)]">
                  <path d="M10 4v6m0 3v.5M3 10a7 7 0 1014 0A7 7 0 003 10z" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                </svg>
              </div>
              <p className="text-[var(--muted-foreground)] text-sm tracking-[0.2em] uppercase font-medium">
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
