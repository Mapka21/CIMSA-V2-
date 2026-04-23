'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, CheckCircle, ArrowRight, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

const spring = { type: 'spring' as const, stiffness: 100, damping: 22 }

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

const PROJECT_TYPES = [
  'Industrial',
  'Comercial',
  'Corporativo',
  'Residencial',
  'Obra Civil',
  'Instalaciones',
  'Otro',
]

// ─── Field components ─────────────────────────────────────────────────────────
function Field({
  label, name, type = 'text', required = true, className,
}: {
  label: string; name: string; type?: string; required?: boolean; className?: string
}) {
  const [focused, setFocused] = useState(false)
  const [hasVal, setHasVal] = useState(false)
  return (
    <div className={cn('relative', className)}>
      <label
        htmlFor={name}
        className={cn(
          'absolute left-0 text-xs font-bold tracking-widest uppercase transition-all duration-200 pointer-events-none',
          focused || hasVal ? '-top-5 text-emerald-500 text-[10px]' : 'top-3 text-[var(--muted-foreground)]'
        )}
      >
        {label}{required && ' *'}
      </label>
      <input
        id={name} name={name} type={type} required={required} autoComplete="off"
        onFocus={() => setFocused(true)}
        onBlur={e => { setFocused(false); setHasVal(!!e.target.value) }}
        onChange={e => setHasVal(!!e.target.value)}
        className="w-full bg-transparent border-b border-[var(--border)] focus:border-emerald-500 text-[var(--foreground)] text-sm py-3 outline-none transition-colors duration-200 placeholder-transparent"
      />
    </div>
  )
}

function SelectField({ name, label }: { name: string; label: string }) {
  const [focused, setFocused] = useState(false)
  const [hasVal, setHasVal] = useState(false)
  return (
    <div className="relative">
      <label
        htmlFor={name}
        className={cn(
          'absolute left-0 text-xs font-bold tracking-widest uppercase transition-all duration-200 pointer-events-none',
          focused || hasVal ? '-top-5 text-emerald-500 text-[10px]' : 'top-3 text-[var(--muted-foreground)]'
        )}
      >
        {label} *
      </label>
      <select
        id={name} name={name} required defaultValue=""
        onFocus={() => setFocused(true)}
        onBlur={e => { setFocused(false); setHasVal(!!e.target.value) }}
        onChange={e => setHasVal(!!e.target.value)}
        className="w-full bg-transparent border-b border-[var(--border)] focus:border-emerald-500 text-[var(--foreground)] text-sm py-3 outline-none transition-colors duration-200 appearance-none cursor-pointer"
      >
        <option value="" disabled className="bg-[var(--card)]" />
        {PROJECT_TYPES.map(t => (
          <option key={t} value={t} className="bg-[var(--card)] text-[var(--foreground)]">{t}</option>
        ))}
      </select>
    </div>
  )
}

function TextareaField({ name, label }: { name: string; label: string }) {
  const [focused, setFocused] = useState(false)
  const [count, setCount] = useState(0)
  return (
    <div className="relative">
      <label
        htmlFor={name}
        className={cn(
          'absolute left-0 text-xs font-bold tracking-widest uppercase transition-all duration-200 pointer-events-none',
          focused || count > 0 ? '-top-5 text-emerald-500 text-[10px]' : 'top-3 text-[var(--muted-foreground)]'
        )}
      >
        {label}
      </label>
      <textarea
        id={name} name={name} rows={4} maxLength={600}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={e => setCount(e.target.value.length)}
        className="w-full bg-transparent border-b border-[var(--border)] focus:border-emerald-500 text-[var(--foreground)] text-sm py-3 outline-none transition-colors duration-200 resize-none"
      />
      <span className="absolute right-0 bottom-1 text-[var(--muted-foreground)] text-[10px] font-mono opacity-40">
        {count}/600
      </span>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export function ContactoContent() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const infoRef = useRef(null)
  const infoInView = useInView(infoRef, { once: true, margin: '-60px' })

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1200))
    setStatus('success')
    formRef.current?.reset()
  }

  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-16 bg-[var(--background)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={spring}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-6 h-[2px] bg-emerald-500" />
              <span className="text-emerald-500 text-xs font-bold tracking-[0.32em] uppercase">Contacto</span>
            </div>
            <h1 className="font-black text-[var(--foreground)] uppercase leading-none tracking-tight mb-5 text-[clamp(56px,9vw,120px)]">
              HABLEMOS.
            </h1>
            <p className="text-[var(--muted-foreground)] text-base md:text-lg max-w-md font-light leading-relaxed">
              Cada proyecto grande empieza con una conversación.
              El equipo de CIMSA responde en menos de 24 horas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="py-20 bg-[var(--card)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 xl:gap-24">

            {/* FORM */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={spring}
                className="text-[var(--foreground)] font-black text-2xl uppercase tracking-tight mb-10"
              >
                Cuéntanos tu proyecto
              </motion.h2>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={spring}
                  className="flex flex-col items-start gap-5 py-16"
                >
                  <CheckCircle size={40} className="text-emerald-500" strokeWidth={1.5} />
                  <h3 className="text-[var(--foreground)] font-black text-3xl uppercase tracking-tight">
                    Mensaje recibido.
                  </h3>
                  <p className="text-[var(--muted-foreground)] text-sm leading-relaxed max-w-sm">
                    El equipo de CIMSA revisará tu solicitud y te contactará en menos de 24 horas hábiles.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-emerald-500 hover:text-emerald-400 text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <ArrowRight size={12} />
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: 0.1 }}
                  className="space-y-10"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <Field label="Nombre" name="nombre" />
                    <Field label="Empresa" name="empresa" required={false} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <Field label="Teléfono" name="telefono" type="tel" />
                    <Field label="Correo electrónico" name="email" type="email" />
                  </div>
                  <SelectField name="tipo" label="Tipo de proyecto" />
                  <TextareaField name="mensaje" label="Descripción del proyecto (opcional)" />

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className={cn(
                      'btn-shine btn-glow w-full flex items-center justify-center gap-3 font-bold tracking-widest uppercase text-sm py-4 transition-all duration-200 cursor-pointer',
                      status === 'sending'
                        ? 'bg-emerald-500/50 text-white/50'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-white'
                    )}
                  >
                    {status === 'sending' ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="inline-block w-4 h-4 border-2 border-white/30 border-t-white"
                          style={{ borderRadius: '50%' }}
                        />
                        Enviando…
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        Enviar solicitud
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </div>

            {/* INFO */}
            <motion.div ref={infoRef} className="space-y-0 divide-y divide-[var(--border)]">
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={infoInView ? { opacity: 1, y: 0 } : {}}
                transition={spring}
                className="text-[var(--foreground)] font-black text-2xl uppercase tracking-tight pb-8"
              >
                Datos de contacto
              </motion.h2>

              {[
                {
                  Icon: Phone,
                  label: 'Teléfono',
                  value: '(81) 83 86 37 70\n(81) 83 86 37 71\n(81) 83 86 37 72',
                  href: 'tel:+528183863770',
                },
                {
                  Icon: Mail,
                  label: 'Correo',
                  value: 'info@cimsaconstrucciones.mx',
                  href: 'mailto:info@cimsaconstrucciones.mx',
                },
                {
                  Icon: MapPin,
                  label: 'Domicilio de Atención',
                  value: 'Luis Garza #122, Burócratas Municipales\nApodaca, Nuevo León, C.P. 66604',
                  href: 'https://maps.google.com/maps?q=Luis+Garza+122,+Apodaca,+Nuevo+Le%C3%B3n',
                },
                {
                  Icon: MapPin,
                  label: 'Domicilio Fiscal',
                  value: 'José Timoteo Rosales #3808, Niño Artillero\nMonterrey, N.L., C.P. 64280',
                  href: null,
                },
                {
                  Icon: Clock,
                  label: 'Horario',
                  value: 'Lun–Vie  9:00 – 18:00\nSáb  9:00 – 14:00',
                  href: null,
                },
              ].map(({ Icon, label, value, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 24 }}
                  animate={infoInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ ...spring, delay: i * 0.08 }}
                  className="flex gap-4 py-6"
                >
                  <Icon size={16} className="text-emerald-500 mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="text-emerald-500/70 text-[10px] font-bold tracking-[0.2em] uppercase mb-1.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] text-sm leading-relaxed transition-colors whitespace-pre-line"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-[var(--muted-foreground)] text-sm leading-relaxed whitespace-pre-line">
                        {value}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="h-[420px] md:h-[520px] relative overflow-hidden border-t border-[var(--border)]">
        <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-[var(--card)]/60 to-transparent" />
        <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
          <span className="block w-4 h-[2px] bg-emerald-500" />
          <span className="text-emerald-500 text-[10px] font-bold tracking-[0.3em] uppercase">Apodaca, N.L.</span>
        </div>
        <iframe
          title="CIMSA Construcciones — Ubicación"
          src="https://maps.google.com/maps?q=Luis+Garza+122,+Apodaca,+Nuevo+Le%C3%B3n,+M%C3%A9xico&output=embed&z=16"
          className="w-full h-full opacity-80 hover:opacity-100 transition-all duration-700"
          loading="lazy"
          allowFullScreen
          aria-label="Mapa de ubicación CIMSA"
        />
      </section>
    </>
  )
}
