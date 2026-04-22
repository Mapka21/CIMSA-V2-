'use client'

import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, MapPin, DollarSign, Calendar } from 'lucide-react'
import type { Project } from '@/lib/projects-data'
import { cn } from '@/lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [photoIndex, setPhotoIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // Reset on project change
  useEffect(() => { setPhotoIndex(0) }, [project?.id])

  // Keyboard nav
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
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [project, onClose, prev, next])

  // Lock scroll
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
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-[6px]"
          />

          {/* Modal panel */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.93, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 24 }}
            transition={{ duration: 0.42, ease }}
            className="fixed inset-3 sm:inset-6 md:inset-10 lg:inset-[5vw] z-[61] flex flex-col lg:flex-row bg-[#111111] border border-[#252525] overflow-hidden shadow-2xl"
          >
            {/* ── LEFT: Gallery ── */}
            <div className="relative flex-1 bg-[#0a0a0a] overflow-hidden" style={{ minHeight: 260 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={photoIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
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
                </motion.div>
              </AnimatePresence>

              {/* Prev */}
              {photoIndex > 0 && (
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/55 hover:bg-black/85 border border-white/10 hover:border-emerald-500/50 flex items-center justify-center text-white/70 hover:text-white transition-all duration-200"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft size={18} />
                </button>
              )}

              {/* Next */}
              {photoIndex < project.photoCount - 1 && (
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/55 hover:bg-black/85 border border-white/10 hover:border-emerald-500/50 flex items-center justify-center text-white/70 hover:text-white transition-all duration-200"
                  aria-label="Foto siguiente"
                >
                  <ChevronRight size={18} />
                </button>
              )}

              {/* Dot indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {Array.from({ length: project.photoCount }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPhotoIndex(i)}
                    aria-label={`Foto ${i + 1}`}
                    className={cn(
                      'h-1.5 transition-all duration-300',
                      i === photoIndex
                        ? 'w-5 bg-emerald-500'
                        : 'w-1.5 bg-white/30 hover:bg-white/60'
                    )}
                  />
                ))}
              </div>

              {/* Photo counter */}
              <div className="absolute top-3 left-3 z-10 bg-black/50 px-2 py-1 text-white/60 text-[10px] font-mono">
                {photoIndex + 1} / {project.photoCount}
              </div>
            </div>

            {/* ── RIGHT: Info panel ── */}
            <div className="lg:w-[360px] xl:w-[400px] flex flex-col overflow-hidden">

              {/* Header */}
              <div className="flex items-start justify-between p-5 border-b border-[#1e1e1e] shrink-0">
                <div className="pr-4">
                  <span className="inline-block bg-emerald-500 text-white text-[9px] font-black tracking-[0.2em] uppercase px-2 py-0.5 mb-2">
                    {project.categoria}
                  </span>
                  <h2 className="text-white font-black text-base leading-tight uppercase tracking-tight">
                    {project.nombre}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="shrink-0 mt-0.5 w-8 h-8 flex items-center justify-center text-white/35 hover:text-white hover:bg-white/8 transition-all duration-150"
                  aria-label="Cerrar"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-5">

                {/* Importe — destacado */}
                <div className="bg-[#0a0a0a] border-l-[3px] border-emerald-500 pl-4 pr-3 py-3">
                  <p className="text-emerald-500/70 text-[9px] font-bold tracking-[0.2em] uppercase mb-0.5">
                    Importe
                  </p>
                  <p className="text-emerald-500 font-black text-2xl tabular-nums leading-none">
                    {project.importe}
                  </p>
                </div>

                {/* Grid de datos */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Cliente', value: project.cliente },
                    { label: 'Status', value: project.status, green: project.status !== 'Concluido' },
                    { label: 'Inicio', value: project.inicio },
                    { label: 'Término', value: project.termino },
                  ].map(({ label, value, green }) => (
                    <div key={label} className="bg-[#0d0d0d] border border-[#1e1e1e] p-3">
                      <p className="text-emerald-500/70 text-[9px] font-bold tracking-[0.18em] uppercase mb-1">
                        {label}
                      </p>
                      <p className={cn(
                        'text-sm font-medium leading-snug',
                        green ? 'text-emerald-400' : 'text-white/80'
                      )}>
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Ubicación */}
                <div>
                  <p className="text-emerald-500/70 text-[9px] font-bold tracking-[0.2em] uppercase mb-2">
                    Ubicación
                  </p>
                  <p className="text-white/65 text-sm flex items-start gap-2 leading-relaxed">
                    <MapPin size={12} className="text-emerald-500/60 mt-0.5 shrink-0" />
                    {project.ubicacion}
                  </p>
                </div>

                {/* Proceso / alcances */}
                <div>
                  <p className="text-emerald-500/70 text-[9px] font-bold tracking-[0.2em] uppercase mb-3">
                    Alcances del Proyecto
                  </p>
                  <ul className="space-y-2">
                    {project.proceso.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-white/60 text-sm leading-relaxed">
                        <span className="block w-1 h-1 bg-emerald-500 shrink-0 mt-[7px]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Footer CTA */}
              <div className="p-5 border-t border-[#1e1e1e] shrink-0">
                <a
                  href="/contacto"
                  onClick={onClose}
                  className="btn-shine btn-glow flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold tracking-widest uppercase text-xs py-3 transition-colors duration-150"
                >
                  Solicitar Proyecto Similar
                </a>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  return createPortal(modal, document.body)
}
