'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { clientLogos } from '@/lib/projects-data'

type LogoList = typeof clientLogos

const LOGO_W = 200
const LOGO_H = 96

function LogoTrack({
  logos,
  direction = 'left',
  speed = 55,
  className = '',
}: {
  logos: LogoList
  direction?: 'left' | 'right'
  speed?: number
  className?: string
}) {
  const doubled = [...logos, ...logos]
  const trackRef = useRef<HTMLDivElement>(null)
  const paused = useRef(false)
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  const x = useMotionValue(direction === 'right' ? -(logos.length * LOGO_W) : 0)

  useAnimationFrame((_, delta) => {
    if (paused.current || !trackRef.current) return
    const halfWidth = trackRef.current.scrollWidth / 2
    const move = speed * (delta / 1000)
    const next = direction === 'left' ? x.get() - move : x.get() + move
    if (direction === 'left' && next <= -halfWidth) x.set(next + halfWidth)
    else if (direction === 'right' && next >= 0) x.set(next - halfWidth)
    else x.set(next)
  })

  return (
    <div
      className={`overflow-hidden border-t border-[var(--border)] ${className}`}
      onMouseEnter={() => { paused.current = true }}
      onMouseLeave={() => { paused.current = false }}
    >
      <motion.div
        ref={trackRef}
        className="flex items-center"
        style={{ x, width: 'max-content' }}
      >
        {doubled.map((logo, i) => (
          <div
            key={`${logo.slug}-${i}`}
            className="group shrink-0 flex items-center justify-center border-r border-[var(--border)] cursor-default"
            style={{ width: LOGO_W, height: LOGO_H, padding: '20px 28px' }}
          >
            <Image
              src={`/logos/${logo.slug}.png`}
              alt={logo.name}
              width={150}
              height={60}
              className={
                isDark
                  // Oscuro: todos blancos apagados → color real en hover
                  ? 'w-full h-full object-contain select-none transition-all duration-500 brightness-0 invert opacity-40 group-hover:brightness-100 group-hover:invert-0 group-hover:opacity-100'
                  // Claro: todos negros apagados → color real en hover
                  : 'w-full h-full object-contain select-none transition-all duration-500 brightness-0 opacity-25 group-hover:brightness-100 group-hover:opacity-100'
              }
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function ClientsSection() {
  return (
    <section className="py-20 bg-[var(--background)] border-b border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px 0px' }}
        transition={{ type: 'spring', stiffness: 100, damping: 22 }}
        className="max-w-7xl mx-auto px-6 mb-12"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="block w-6 h-[2px] bg-emerald-500" />
          <span className="text-emerald-500 text-xs font-bold tracking-[0.28em] uppercase">
            Nuestros Clientes
          </span>
        </div>
        <h2 className="text-[var(--foreground)] font-black text-3xl md:text-5xl uppercase tracking-tight leading-none">
          Empresas que confían<br />
          <span className="text-[var(--muted-foreground)] opacity-40">en CIMSA.</span>
        </h2>
      </motion.div>

      <LogoTrack logos={clientLogos} direction="left" speed={52} />
      <LogoTrack
        logos={[...clientLogos].reverse()}
        direction="right"
        speed={44}
        className="bg-[var(--card)]"
      />
    </section>
  )
}
