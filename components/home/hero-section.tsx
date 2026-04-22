'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ChevronDown } from 'lucide-react'

const spring = { type: 'spring' as const, stiffness: 100, damping: 22 }

function FadeUp({ children, delay = 0, className }: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const yRaw = useTransform(scrollY, [0, 900], [0, 200])
  const yBg = useSpring(yRaw, { stiffness: 45, damping: 28 })

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col overflow-hidden bg-black">

      {/* Parallax background */}
      <motion.div
        className="absolute inset-[-10%] z-0"
        style={{ y: yBg }}
      >
        <Image
          src="/project_images/11_Kronos_Ampliacion_Nave/11_Kronos_Ampliacion_Nave_foto01.png"
          alt="Nave industrial CIMSA"
          fill
          priority
          quality={92}
          className="object-cover object-center"
        />
        {/* Layered dark overlays */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/15" />
      </motion.div>

      {/* Left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] z-10">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] as const, delay: 0.15 }}
          className="h-full bg-gradient-to-b from-transparent via-emerald-500 to-transparent origin-top opacity-80"
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full pt-28 pb-32">

          {/* Label */}
          <FadeUp delay={0.08} className="flex items-center gap-3 mb-10">
            <span className="block w-8 h-[2px] bg-emerald-500" />
            <span className="text-emerald-500 text-xs font-bold tracking-[0.35em] uppercase">
              Construcción Industrial · Monterrey N.L.
            </span>
          </FadeUp>

          {/* Headline — 2 líneas masivas estilo Apple */}
          <div className="mb-10 space-y-[-0.04em]">
            <motion.div
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.18 }}
            >
              <h1 className="font-black leading-none tracking-tight uppercase text-[clamp(52px,9.5vw,124px)] text-white">
                CONSTRUIMOS
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.30 }}
            >
              <span className="block font-black leading-none tracking-tight uppercase text-[clamp(52px,9.5vw,124px)] bg-gradient-to-r from-emerald-400 via-emerald-300 to-white bg-clip-text text-transparent">
                LO IMPOSIBLE
              </span>
            </motion.div>
          </div>

          {/* Subtitle */}
          <FadeUp delay={0.48}>
            <p className="text-white/50 text-lg md:text-xl max-w-xl leading-relaxed mb-10 font-light tracking-wide">
              Más de 20 años edificando estructuras industriales, comerciales y corporativas
              a lo largo de la República Mexicana.
            </p>
          </FadeUp>

          {/* CTAs */}
          <FadeUp delay={0.64}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/clientes-proyectos"
                className="btn-shine btn-glow inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold tracking-widest uppercase text-sm px-8 py-4 transition-colors duration-150 group cursor-pointer"
              >
                Ver Proyectos
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-150" />
              </Link>
              <Link
                href="/acerca-de"
                className="btn-shine btn-glow-ghost inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/60 text-white/60 hover:text-white font-bold tracking-widest uppercase text-sm px-8 py-4 transition-colors duration-150 cursor-pointer"
              >
                Conoce CIMSA
              </Link>
            </div>
          </FadeUp>

        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.5 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="text-white/25"
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.div>

    </section>
  )
}
