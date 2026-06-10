'use client'

import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import type { Project } from '@/lib/projects-data'
import { cn } from '@/lib/utils'

const EASE = [0.32, 0.72, 0, 1] as const

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [photoIndex, setPhotoIndex] = useState(0)
  const [mounted, setMounted]       = useState(false)

  useEffect(() => setMounted(true), [])
  useEffect(() => { setPhotoIndex(0) }, [project?.id])

  const prev = useCallback(() => {
    if (!project) return
    setPhotoIndex(i => Math.max(0, i - 1))
  }, [project])

  const next = useCallback(() => {
    if (!project) return
    setPhotoIndex(i => Math.min(project.photoCount - 1, i + 1))
  }, [project])

  useEffect(() => {
    if (!project) return
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape')      onClose()
      if (e.key === 'ArrowLeft')   prev()
      if (e.key === 'ArrowRight')  next()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [project, onClose, prev, next])

  useEffect(() => {
    if (!project) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [project])

  if (!mounted) return null

  const photoNum = String(photoIndex + 1).padStart(2, '0')
  const photoSrc = project
    ? `/project_images/${project.imageFolder}/${project.imageFolder}_foto${photoNum}.${project.imageExt}`
    : ''

  const modal = (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xl"
          />

          {/* Modal — Double-Bezel */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 32, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.94, y: 16, filter: 'blur(4px)' }}
            transition={{ duration: 0.55, ease: EASE }}
            className="fixed z-[61] inset-4 sm:inset-8 md:inset-12 lg:inset-[4vw]
                       p-2 rounded-[2.5rem] bg-[var(--surface)] border border-[var(--border)]
                       shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
          >
            {/* Inner core */}
            <div className="rounded-[calc(2.5rem-0.5rem)] overflow-hidden
                            bg-[var(--card)] h-full flex flex-col lg:flex-row
                            shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">

              {/* ── LEFT: Gallery ── */}
              <div className="relative flex-1 bg-black overflow-hidden" style={{ minHeight: 280 }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={photoIndex}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={photoSrc}
                      alt={`${project.nombre} — foto ${photoIndex + 1}`}
                      fill
                      quality={88}
                      className="object-cover"
                      priority={photoIndex === 0}
                    />
                    {/* Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Nav arrows */}
                {photoIndex > 0 && (
                  <motion.button
                    onClick={prev}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10
                               w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm
                               border border-white/10 hover:border-white/30
                               flex items-center justify-center text-white/70 hover:text-white
                               transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    aria-label="Foto anterior"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.button>
                )}

                {photoIndex < project.photoCount - 1 && (
                  <motion.button
                    onClick={next}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10
                               w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm
                               border border-white/10 hover:border-white/30
                               flex items-center justify-center text-white/70 hover:text-white
                               transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    aria-label="Foto siguiente"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.button>
                )}

                {/* Dot indicators */}
                {project.photoCount > 1 && (
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {Array.from({ length: project.photoCount }).map((_, i) => (
                      <motion.button
                        key={i}
                        onClick={() => setPhotoIndex(i)}
                        animate={{ width: i === photoIndex ? 20 : 6, opacity: i === photoIndex ? 1 : 0.4 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="h-1.5 rounded-full bg-white cursor-pointer"
                        aria-label={`Foto ${i + 1}`}
                      />
                    ))}
                  </div>
                )}

                {/* Counter */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm
                                   text-white/60 text-[10px] font-mono">
                    {photoIndex + 1} / {project.photoCount}
                  </span>
                </div>

                {/* Close (on image, mobile) */}
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="absolute top-4 right-4 z-10 lg:hidden
                             w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm
                             border border-white/10 flex items-center justify-center
                             text-white/70 hover:text-white transition-all duration-300"
                  aria-label="Cerrar"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </motion.button>
              </div>

              {/* ── RIGHT: Info panel ── */}
              <div className="lg:w-[380px] xl:w-[420px] flex flex-col overflow-hidden">

                {/* Header */}
                <div className="flex items-start justify-between p-6 border-b border-[var(--border)] shrink-0">
                  <div className="pr-4 flex-1 min-w-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                                     bg-[var(--primary)]/12 text-[var(--primary-light)]
                                     text-[9px] font-semibold tracking-[0.16em] uppercase mb-2">
                      {project.categoria}
                    </span>
                    <h2 className="text-[var(--foreground)] font-bold text-base leading-tight uppercase tracking-tight">
                      {project.nombre}
                    </h2>
                  </div>
                  <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className="hidden lg:flex shrink-0 w-9 h-9 rounded-full border border-[var(--border)]
                               items-center justify-center text-[var(--muted-foreground)]
                               hover:text-[var(--foreground)] hover:border-[var(--border-strong)]
                               transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    aria-label="Cerrar"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </motion.button>
                </div>

                {/* Scrollable body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">

                  {/* Importe — double-bezel highlight */}
                  <div className="p-1.5 rounded-2xl bg-[var(--surface)] border border-[var(--primary)]/20">
                    <div className="rounded-[calc(1rem-0.375rem)] bg-[var(--primary)]/8 px-4 py-3
                                    shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                      <p className="text-[var(--primary-light)]/60 text-[9px] font-semibold tracking-[0.2em] uppercase mb-0.5">
                        Importe del Proyecto
                      </p>
                      <p className="text-[var(--primary-light)] font-mono font-semibold text-2xl tabular-nums leading-none">
                        {project.importe}
                      </p>
                    </div>
                  </div>

                  {/* Data grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Cliente',   value: project.cliente },
                      { label: 'Status',    value: project.status, accent: project.status !== 'Concluido' },
                      { label: 'Inicio',    value: project.inicio },
                      { label: 'Término',   value: project.termino },
                    ].map(({ label, value, accent }) => (
                      <div key={label}
                           className="p-1 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                        <div className="rounded-[calc(0.75rem-0.25rem)] bg-[var(--card)] px-3 py-2.5
                                        shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)]">
                          <p className="text-[var(--primary-light)]/50 text-[9px] font-semibold tracking-[0.18em] uppercase mb-1">
                            {label}
                          </p>
                          <p className={cn(
                            'text-sm font-medium leading-snug',
                            accent ? 'text-[var(--primary-light)]' : 'text-[var(--foreground)] opacity-80'
                          )}>
                            {value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Ubicación */}
                  <div>
                    <p className="text-[var(--primary-light)]/50 text-[9px] font-semibold tracking-[0.2em] uppercase mb-2">
                      Ubicación
                    </p>
                    <p className="text-[var(--muted-foreground)] text-sm flex items-start gap-2 leading-relaxed">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                           className="text-[var(--primary)]/60 mt-0.5 shrink-0">
                        <path d="M6 1C4.34 1 3 2.34 3 4c0 2.5 3 7 3 7s3-4.5 3-7c0-1.66-1.34-3-3-3zm0 4a1 1 0 110-2 1 1 0 010 2z" fill="currentColor"/>
                      </svg>
                      {project.ubicacion}
                    </p>
                  </div>

                  {/* Alcances */}
                  <div>
                    <p className="text-[var(--primary-light)]/50 text-[9px] font-semibold tracking-[0.2em] uppercase mb-3">
                      Alcances del Proyecto
                    </p>
                    <ul className="space-y-2">
                      {project.proceso.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[var(--muted-foreground)] text-sm leading-relaxed">
                          <span className="block w-1 h-1 rounded-full bg-[var(--primary)] shrink-0 mt-[7px]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Footer CTA */}
                <div className="p-6 border-t border-[var(--border)] shrink-0">
                  <a
                    href="/contacto"
                    onClick={onClose}
                    className="btn-primary w-full justify-center text-xs py-3.5"
                  >
                    <span>Solicitar Proyecto Similar</span>
                    <span className="btn-icon ml-auto">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 8L8 2M8 2H3M8 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </a>
                </div>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  return createPortal(modal, document.body)
}
