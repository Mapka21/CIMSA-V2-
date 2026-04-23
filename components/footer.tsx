'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

// ── Iconos SVG ────────────────────────────────────────────────────────────────
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}

// ── Botón social circular minimalista ─────────────────────────────────────────
function SocialButton({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="relative flex items-center justify-center w-9 h-9 rounded-full overflow-hidden cursor-pointer"
      whileHover="hovered"
      initial="idle"
    >
      {/* Anillo exterior */}
      <motion.span
        className="absolute inset-0 rounded-full border"
        variants={{
          idle:    { scale: 0.75, opacity: 0, borderColor: 'rgba(16,185,129,0)' },
          hovered: { scale: 1,    opacity: 1, borderColor: 'rgba(16,185,129,0.55)' },
        }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      />
      {/* Fill sutil */}
      <motion.span
        className="absolute inset-0 rounded-full bg-emerald-500"
        variants={{
          idle:    { scale: 0, opacity: 0 },
          hovered: { scale: 1, opacity: 0.08 },
        }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      />
      {/* Ícono */}
      <motion.span
        className="relative z-10"
        variants={{
          idle:    { y: 0,  opacity: 0.4, scale: 1,    color: 'var(--muted-foreground)' },
          hovered: { y: -1, opacity: 1,   scale: 1.18, color: '#10b981' },
        }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        {icon}
      </motion.span>
    </motion.a>
  )
}

// ─────────────────────────────────────────────────────────────────────────────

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

// ⚠️ Cambia estas URLs por las reales de CIMSA
const socialLinks = [
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/company/cimsa-construcciones', icon: <LinkedInIcon /> },
  { label: 'Instagram', href: 'https://www.instagram.com/cimsaconstrucciones',         icon: <InstagramIcon /> },
  { label: 'Facebook',  href: 'https://www.facebook.com/cimsaconstrucciones',          icon: <FacebookIcon /> },
]

const colVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px 0px' as never })

  return (
    <footer className="bg-[var(--card)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">

        <motion.div
          ref={ref}
          variants={colVariants}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-[var(--border)]"
        >
          {/* Brand */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-[3px] h-7 bg-emerald-500" />
              <span className="text-[var(--foreground)] font-black text-xl tracking-[0.2em] uppercase">CIMSA</span>
            </div>
            <p className="text-[var(--muted-foreground)] text-sm leading-relaxed mb-6 max-w-xs">
              Construcciones Industriales de Monterrey — más de 20 años edificando el norte
              y la República Mexicana con calidad, integridad e innovación.
            </p>
            {/* Redes sociales */}
            <div className="flex items-center gap-0.5">
              {socialLinks.map((s) => (
                <SocialButton key={s.label} {...s} />
              ))}
            </div>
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
                    className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="block w-3 h-[1px] bg-[var(--border)] group-hover:bg-emerald-500 group-hover:w-5 transition-all duration-200" />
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
                <li key={s} className="text-[var(--muted-foreground)] text-sm flex items-center gap-2">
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
                  className="flex items-start gap-3 text-[var(--muted-foreground)] hover:text-[var(--foreground)] text-sm transition-colors group"
                >
                  <Phone size={14} className="mt-0.5 shrink-0 group-hover:text-emerald-500" />
                  (81) 8386-3770 / 3771 / 3772
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@cimsaconstrucciones.mx"
                  className="flex items-start gap-3 text-[var(--muted-foreground)] hover:text-[var(--foreground)] text-sm transition-colors group"
                >
                  <Mail size={14} className="mt-0.5 shrink-0 group-hover:text-emerald-500" />
                  info@cimsaconstrucciones.mx
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-[var(--muted-foreground)] text-sm">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>
                    Luis Garza #122, Burócratas Municipales<br />
                    Apodaca, Nuevo León, México
                  </span>
                </div>
              </li>
              <li className="text-[var(--muted-foreground)] text-xs pl-[22px] opacity-60">
                Lun–Vie 9:00–18:00 · Sáb 9:00–14:00
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[var(--muted-foreground)] text-xs tracking-wide opacity-60">
            © {new Date().getFullYear()} CIMSA Construcciones Industriales, S.A. de C.V.
            Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-1">
            <span className="block w-1 h-1 bg-emerald-500" />
            <span className="text-[var(--muted-foreground)] text-xs opacity-60">Monterrey, N.L., México</span>
          </div>
        </div>

      </div>
    </footer>
  )
}
