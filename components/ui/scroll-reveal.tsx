'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'none'
  distance?: number
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance = 36,
}: ScrollRevealProps) {
  const initial = {
    opacity: 0,
    y: direction === 'up' ? distance : 0,
    x: direction === 'left' ? distance : 0,
  }

  return (
    <motion.div
      className={cn(className)}
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px 0px' }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 22,
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}
