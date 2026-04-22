'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { financialTimeline, topClients, allProjectsCombined } from '@/lib/projects-data'

const spring = { type: 'spring' as const, stiffness: 100, damping: 22 }

// ─── Animated counter ───────────────────────────────────────────────
function Counter({ to, prefix = '', suffix = '', active }: {
  to: number; prefix?: string; suffix?: string; active: boolean
}) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const dur = 1800
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 4)
      setVal(Math.round(eased * to))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [active, to])
  return <>{prefix}{val}{suffix}</>
}

// ─── Clip-path word reveal ───────────────────────────────────────────
function WordReveal({ text, className, delay = 0, once = true }: {
  text: string; className?: string; delay?: number; once?: boolean
}) {
  const words = text.split(' ')
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={{ y: '105%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once, margin: '-40px 0px' }}
            transition={{ ...spring, delay: delay + i * 0.07 }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

// ─── Revenue bar ─────────────────────────────────────────────────────
const MAX_REVENUE = 45292545
function RevenueBar({ item, index }: { item: typeof financialTimeline[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px 0px' })
  const pct = item.amount / MAX_REVENUE
  return (
    <div ref={ref} className="flex flex-col items-center gap-3 group">
      <span className="text-white/40 text-[11px] font-mono tabular-nums">{item.formatted}</span>
      <div className="relative w-px flex-1 bg-[#1e1e1e] flex items-end" style={{ minHeight: 160 }}>
        <motion.div
          className="absolute bottom-0 w-full bg-emerald-500 origin-bottom"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ ...spring, delay: index * 0.06 }}
          style={{ height: `${pct * 100}%` }}
        />
      </div>
      <span className="text-white/30 text-[11px] font-bold tracking-widest">{item.year}</span>
      {item.year === '2022' && (
        <span className="text-emerald-500 text-[9px] tracking-widest uppercase">PICO</span>
      )}
      {item.year === '2020' && (
        <span className="text-white/20 text-[9px] tracking-widest uppercase">COVID</span>
      )}
    </div>
  )
}

const SERVICES = [
  'Construcción Industrial',
  'Obra Comercial',
  'Proyectos Corporativos',
  'Construcción Residencial',
  'Instalaciones Hidrosanitarias',
  'Obra Civil',
  'Instalaciones Eléctricas',
]

const VALUES = [
  {
    n: '01',
    title: 'INTEGRIDAD',
    body: 'Cada centímetro cuadrado de obra refleja nuestro compromiso con el cliente, sin importar si hay o no supervisión.',
  },
  {
    n: '02',
    title: 'INGENIERÍA',
    body: 'Dos décadas de experiencia técnica aplicada a soluciones reales. No teorizamos — construimos.',
  },
  {
    n: '03',
    title: 'IMPACTO',
    body: 'Estructuras que duran décadas. Cuando CIMSA pone la firma, el cliente duerme tranquilo.',
  },
  {
    n: '04',
    title: 'INNOVACIÓN',
    body: 'Adoptamos nuevas tecnologías y métodos constructivos sin sacrificar la solidez probada por el tiempo.',
  },
]

export function NosotrosContent() {
  // Parallax hero bg
  const heroRef = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const yRaw = useTransform(scrollY, [0, 600], [0, 120])
  const yHero = useSpring(yRaw, { stiffness: 45, damping: 28 })

  // Stats trigger
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-60px 0px' })

  const totalRevenue = financialTimeline.reduce((s, i) => s + i.amount, 0)
  const totalClients = topClients.length
  const totalProjects = allProjectsCombined.length

  return (
    <>
      {/* ════════════════════════════════════════════
          HERO — Identity
      ════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col justify-end bg-black overflow-hidden pt-20">

        {/* Subtle grid texture */}
        <motion.div
          className="absolute inset-0 z-0 opacity-[0.035]"
          style={{ y: yHero }}
          aria-hidden
        >
          <div className="w-full h-full"
            style={{
              backgroundImage: 'linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="block w-6 h-[2px] bg-emerald-500" />
            <span className="text-emerald-500 text-xs font-bold tracking-[0.32em] uppercase">
              Nosotros
            </span>
          </motion.div>

          {/* Massive stacked headline */}
          <h1 className="font-black uppercase leading-none tracking-tight text-[clamp(60px,10vw,140px)] text-white overflow-hidden">
            <WordReveal text="DESDE" delay={0} />
            <br />
            <WordReveal text="2004," delay={0.1} className="text-emerald-500" />
            <br />
            <WordReveal text="CONSTRUIMOS" delay={0.22} />
            <br />
            <WordReveal text="EN SERIO." delay={0.34} />
          </h1>

          {/* Stats strip */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.7 }}
            className="flex flex-wrap gap-12 mt-14 pt-10 border-t border-[#1e1e1e]"
          >
            {[
              { val: 20, suffix: '+', label: 'Años en operación' },
              { val: totalProjects, suffix: '+', label: 'Proyectos realizados' },
              { val: totalClients, suffix: '', label: 'Clientes activos' },
            ].map(({ val, suffix, label }) => (
              <div key={label}>
                <div className="text-emerald-500 font-black text-5xl tabular-nums leading-none mb-1">
                  <Counter to={val} suffix={suffix} active={statsInView} />
                </div>
                <div className="text-white/35 text-xs tracking-widest uppercase">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          MANIFESTO
      ════════════════════════════════════════════ */}
      <section className="py-28 md:py-40 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-white/15 text-xs font-bold tracking-[0.3em] uppercase mb-10">
            Nuestra filosofía
          </p>
          <blockquote>
            <p className="font-black text-white uppercase leading-[1.05] tracking-tight text-[clamp(32px,5.5vw,72px)]">
              <WordReveal text="No construimos paredes." delay={0} />{' '}
              <WordReveal text="Construimos el México" delay={0.2} />{' '}
              <WordReveal text="que mueve al mundo." delay={0.4} />
            </p>
          </blockquote>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ ...spring, delay: 0.6 }}
            className="text-white/30 text-sm mt-8 max-w-sm leading-relaxed"
          >
            Cada proyecto es una apuesta de confianza. Desde una nave industrial
            hasta un hospital, CIMSA entrega con el mismo estándar de excelencia.
          </motion.p>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          FACTURACIÓN — Revenue Timeline
      ════════════════════════════════════════════ */}
      <section className="py-20 bg-black border-y border-[#141414]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={spring}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="block w-6 h-[2px] bg-emerald-500" />
                <span className="text-emerald-500 text-xs font-bold tracking-[0.28em] uppercase">
                  Crecimiento
                </span>
              </div>
              <h2 className="text-white font-black text-3xl md:text-5xl uppercase leading-none tracking-tight">
                $230M+<br />
                <span className="text-white/25">facturados.</span>
              </h2>
            </div>
            <p className="text-white/30 text-sm max-w-xs leading-relaxed">
              Ocho años de datos. Cada barra es un año de trabajo, equipos
              en campo y resultados que hablan por sí solos.
            </p>
          </motion.div>

          {/* Bar chart */}
          <div className="flex items-end gap-3 md:gap-5 h-[240px] justify-between">
            {financialTimeline.map((item, i) => (
              <RevenueBar key={item.year} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SERVICIOS — numbered list
      ════════════════════════════════════════════ */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={spring}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-6 h-[2px] bg-emerald-500" />
              <span className="text-emerald-500 text-xs font-bold tracking-[0.28em] uppercase">
                Especialidades
              </span>
            </div>
            <h2 className="text-white font-black text-3xl md:text-5xl uppercase leading-none tracking-tight">
              Lo que<br /><span className="text-white/25">construimos.</span>
            </h2>
          </motion.div>

          <div className="divide-y divide-[#141414]">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ ...spring, delay: i * 0.06 }}
                className="flex items-center gap-6 py-5 group cursor-default"
              >
                <span className="text-emerald-500/50 font-mono text-sm tabular-nums w-8 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-white font-bold text-lg md:text-xl uppercase tracking-wide group-hover:text-emerald-400 transition-colors duration-200">
                  {service}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          VALORES — 2×2 grid
      ════════════════════════════════════════════ */}
      <section className="py-24 bg-black border-t border-[#141414]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={spring}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-6 h-[2px] bg-emerald-500" />
              <span className="text-emerald-500 text-xs font-bold tracking-[0.28em] uppercase">
                Fundamentos
              </span>
            </div>
            <h2 className="text-white font-black text-3xl md:text-5xl uppercase leading-none tracking-tight">
              Cómo operamos.<br /><span className="text-white/25">Sin excepción.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#141414]">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.n}
                initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ ...spring, delay: (i % 2) * 0.1 }}
                className="bg-black p-8 md:p-10 group"
              >
                <span className="text-emerald-500/40 font-mono text-xs tracking-widest mb-4 block">
                  {v.n}
                </span>
                <h3 className="text-white font-black text-2xl md:text-3xl uppercase tracking-tight mb-4 group-hover:text-emerald-400 transition-colors duration-300">
                  {v.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                  {v.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          TOP CLIENTS — clean table
      ════════════════════════════════════════════ */}
      <section className="py-24 bg-[#050505] border-t border-[#141414]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={spring}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-6 h-[2px] bg-emerald-500" />
              <span className="text-emerald-500 text-xs font-bold tracking-[0.28em] uppercase">
                Clientes
              </span>
            </div>
            <h2 className="text-white font-black text-3xl md:text-5xl uppercase leading-none tracking-tight">
              Ellos confían.<br /><span className="text-white/25">Nosotros entregamos.</span>
            </h2>
          </motion.div>

          <div className="divide-y divide-[#111]">
            {topClients.slice(0, 10).map((c, i) => (
              <motion.div
                key={c.rank}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-10px' }}
                transition={{ ...spring, delay: i * 0.04 }}
                className="flex items-center justify-between py-4 gap-6 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="text-emerald-500/30 font-mono text-xs w-6 shrink-0 tabular-nums">
                    {String(c.rank).padStart(2, '0')}
                  </span>
                  <span className="text-white/60 text-sm truncate group-hover:text-white transition-colors duration-200">
                    {c.cliente}
                  </span>
                </div>
                <span className="text-emerald-500/60 text-xs font-bold font-mono tabular-nums shrink-0">
                  {c.importe}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          CTA — hire us
      ════════════════════════════════════════════ */}
      <section className="py-32 bg-black border-t border-[#141414]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={spring}
          >
            <p className="text-white/20 text-xs font-bold tracking-[0.3em] uppercase mb-8">
              ¿Siguiente paso?
            </p>
            <h2 className="text-white font-black text-[clamp(40px,7vw,96px)] uppercase leading-none tracking-tight mb-10">
              Tu proyecto<br />
              <span className="text-emerald-500">nos espera.</span>
            </h2>
            <Link
              href="/contacto"
              className="btn-shine btn-glow inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold tracking-widest uppercase text-sm px-10 py-5 transition-colors duration-150 group cursor-pointer"
            >
              Contactar a CIMSA
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-150" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
