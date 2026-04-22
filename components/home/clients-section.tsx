'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion'
import Image from 'next/image'
import { clientLogos } from '@/lib/projects-data'

type LogoList = typeof clientLogos

const LOGO_W = 168
const LOGO_H = 76

function LogoTrack({
  logos,
  direction = 'left',
  speed = 55,
  rowBg = 'bg-black',
}: {
  logos: LogoList
  direction?: 'left' | 'right'
  speed?: number
  rowBg?: string
}) {
  const doubled = [...logos, ...logos]
  const trackRef = useRef<HTMLDivElement>(null)
  const paused = useRef(false)

  // Right track starts offset so both directions look natural from load
  const x = useMotionValue(direction === 'right' ? -(logos.length * LOGO_W) : 0)

  useAnimationFrame((_, delta) => {
    if (paused.current || !trackRef.current) return
    const halfWidth = trackRef.current.scrollWidth / 2
    const move = speed * (delta / 1000)
    const next = direction === 'left' ? x.get() - move : x.get() + move

    if (direction === 'left' && next <= -halfWidth) {
      x.set(next + halfWidth)
    } else if (direction === 'right' && next >= 0) {
      x.set(next - halfWidth)
    } else {
      x.set(next)
    }
  })

  return (
    <div
      className={`overflow-hidden border-t border-[#141414] ${rowBg}`}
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
            className="group shrink-0 flex items-center justify-center border-r border-[#141414] cursor-default"
            style={{ width: LOGO_W, height: LOGO_H, padding: '16px 24px' }}
          >
            <Image
              src={`/logos/${logo.slug}.png`}
              alt={logo.name}
              width={120}
              height={44}
              className="w-full h-full object-contain select-none brightness-0 invert opacity-60 group-hover:brightness-100 group-hover:invert-0 group-hover:opacity-100 transition-all duration-500"
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function ClientsSection() {
  return (
    <section className="py-20 bg-black border-b border-[#141414]">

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
        <h2 className="text-white font-black text-3xl md:text-5xl uppercase tracking-tight leading-none">
          Empresas que confían<br />
          <span className="text-white/30">en CIMSA.</span>
        </h2>
      </motion.div>

      <LogoTrack logos={clientLogos} direction="left" speed={52} rowBg="bg-black" />
      <LogoTrack logos={[...clientLogos].reverse()} direction="right" speed={44} rowBg="bg-[#050505]" />

    </section>
  )
}
