'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, Building2, CalendarCheck } from 'lucide-react'

interface Stat {
  icon: React.ElementType
  value: number
  suffix: string
  prefix?: string
  label: string
  sublabel: string
}

const stats: Stat[] = [
  {
    icon: CalendarCheck,
    value: 20,
    suffix: '+',
    label: 'Años de Experiencia',
    sublabel: 'Desde 2004 en el mercado',
  },
  {
    icon: TrendingUp,
    value: 230,
    suffix: 'M+',
    prefix: '$',
    label: 'Facturado',
    sublabel: 'En proyectos ejecutados',
  },
  {
    icon: Building2,
    value: 45,
    suffix: '+',
    label: 'Proyectos Realizados',
    sublabel: 'Industrial, comercial y más',
  },
]

function AnimatedNumber({ target, prefix = '', suffix = '', active }: {
  target: number
  prefix?: string
  suffix?: string
  active: boolean
}) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!active) return
    const duration = 1600
    const startTime = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCurrent(Math.round(eased * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [active, target])

  return <span className="tabular-nums">{prefix}{current}{suffix}</span>
}

export function StatsBar() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px 0px' as never })

  return (
    <section className="bg-[var(--card)] border-y border-[var(--border)]">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            const isLast = i === stats.length - 1
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px 0px' }}
                transition={{
                  type: 'spring',
                  stiffness: 100,
                  damping: 22,
                  delay: i * 0.1,
                }}
                className={`flex items-center gap-5 py-10 px-6 ${
                  !isLast ? 'md:border-r border-b md:border-b-0 border-[var(--border)]' : ''
                }`}
              >
                {/* Icon box */}
                <div className="shrink-0 w-12 h-12 border border-emerald-500/25 bg-emerald-500/5 flex items-center justify-center transition-all duration-300 hover:border-emerald-500/60 hover:bg-emerald-500/10 cursor-default">
                  <Icon size={20} className="text-emerald-500" strokeWidth={1.5} />
                </div>

                {/* Numbers */}
                <div>
                  <div className="text-emerald-500 font-black text-4xl leading-none tracking-tight mb-1">
                    <AnimatedNumber
                      target={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      active={isInView}
                    />
                  </div>
                  <div className="text-[var(--foreground)] font-semibold text-sm tracking-wide uppercase">
                    {stat.label}
                  </div>
                  <div className="text-[var(--muted-foreground)] text-xs mt-0.5 opacity-60">
                    {stat.sublabel}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
