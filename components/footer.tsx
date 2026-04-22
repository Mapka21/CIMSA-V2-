'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/clientes-proyectos', label: 'Proyectos' },
  { href: '/acerca-de', label: 'Acerca de' },
  { href: '/contacto', label: 'Contacto' },
]

const services = [
  'Construcción Industrial',
  'Obra Comercial',
  'Proyectos Corporativos',
  'Construcción Residencial',
  'Instalaciones Hidrosanitarias',
  'Obra Civil',
  'Instalaciones Eléctricas',
]

const colVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px 0px' as never })

  return (
    <footer className="bg-[#0d0d0d] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">

        <motion.div
          ref={ref}
          variants={colVariants}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-[#1a1a1a]"
        >

          {/* Brand */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-[3px] h-7 bg-emerald-500" />
              <span className="text-white font-black text-xl tracking-[0.2em] uppercase">CIMSA</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Construcciones Industriales de Monterrey — más de 20 años edificando el norte
              y la República Mexicana con calidad, integridad e innovación.
            </p>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/40 hover:text-emerald-500 text-sm transition-colors"
            >
              <ExternalLink size={16} />
              LinkedIn
            </a>
          </motion.div>

          {/* Nav */}
          <motion.div variants={itemVariants}>
            <p className="text-emerald-500 text-xs font-bold tracking-[0.2em] uppercase mb-5">
              Navegación
            </p>
            <ul className="space-y-3">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="block w-3 h-[1px] bg-[#333] group-hover:bg-emerald-500 group-hover:w-5 transition-all duration-200" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <p className="text-emerald-500 text-xs font-bold tracking-[0.2em] uppercase mb-5">
              Servicios
            </p>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s} className="text-white/50 text-sm flex items-center gap-2">
                  <span className="block w-1 h-1 bg-emerald-500 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <p className="text-emerald-500 text-xs font-bold tracking-[0.2em] uppercase mb-5">
              Contacto
            </p>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+528183863770"
                  className="flex items-start gap-3 text-white/50 hover:text-white text-sm transition-colors group"
                >
                  <Phone size={14} className="mt-0.5 shrink-0 group-hover:text-emerald-500" />
                  (81) 8386-3770 / 3771 / 3772
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@cimsaconstrucciones.mx"
                  className="flex items-start gap-3 text-white/50 hover:text-white text-sm transition-colors group"
                >
                  <Mail size={14} className="mt-0.5 shrink-0 group-hover:text-emerald-500" />
                  info@cimsaconstrucciones.mx
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/50 text-sm">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>
                    Luis Garza #122, Burócratas Municipales<br />
                    Apodaca, Nuevo León, México
                  </span>
                </div>
              </li>
              <li className="text-white/30 text-xs pl-[22px]">
                Lun–Vie 9:00–18:00 · Sáb 9:00–14:00
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs tracking-wide">
            © {new Date().getFullYear()} CIMSA Construcciones Industriales, S.A. de C.V.
            Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-1">
            <span className="block w-1 h-1 bg-emerald-500" />
            <span className="text-white/25 text-xs">Monterrey, N.L., México</span>
          </div>
        </div>

      </div>
    </footer>
  )
}
