'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/clientes-proyectos', label: 'Proyectos' },
  { href: '/acerca-de', label: 'Acerca de' },
  { href: '/contacto', label: 'Contacto' },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300',
          scrolled
            ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#262626]'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="block w-[3px] h-7 bg-emerald-500 group-hover:h-9 transition-all duration-200" />
            <span className="text-white font-black text-xl tracking-[0.2em] uppercase">
              CIMSA
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'relative text-sm font-medium tracking-wider uppercase transition-colors duration-150',
                  'after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-emerald-500',
                  'after:origin-left after:scale-x-0 after:transition-transform after:duration-200',
                  'hover:text-white hover:after:scale-x-100',
                  pathname === href
                    ? 'text-white after:scale-x-100'
                    : 'text-white/60'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contacto"
              className="btn-shine btn-glow hidden md:flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold tracking-widest uppercase px-5 py-2.5"
            >
              <Phone size={14} strokeWidth={2.5} />
              Contáctanos
            </Link>

            <button
              onClick={() => setOpen(v => !v)}
              className="md:hidden text-white/80 hover:text-white transition-colors"
              aria-label="Menú"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] pt-16 flex flex-col"
          >
            <nav className="flex flex-col px-6 pt-10 gap-1">
              {navLinks.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={href}
                    className={cn(
                      'flex items-center gap-3 py-4 border-b border-[#1a1a1a] text-2xl font-bold uppercase tracking-wider',
                      pathname === href ? 'text-emerald-500' : 'text-white/70'
                    )}
                  >
                    <span className={cn(
                      'block w-[3px] h-6 transition-colors',
                      pathname === href ? 'bg-emerald-500' : 'bg-[#333]'
                    )} />
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="px-6 mt-8">
              <Link
                href="/contacto"
                className="btn-shine btn-glow flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold tracking-widest uppercase py-4 text-base transition-colors"
              >
                <Phone size={16} />
                Contáctanos
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
