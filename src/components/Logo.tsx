'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { site } from '@/data/site'

/**
 * Animated brand logo — the real uploaded logo with a subtle entrance,
 * gentle cursor parallax and a soft glow. Never over-animated: it stays
 * crisp and professional while feeling alive.
 */
export default function Logo({
  className = '',
  animated = true,
}: {
  className?: string
  animated?: boolean
}) {
  const reducedMotion = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.4 })
  const sy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.4 })
  const [hovered, setHovered] = useState(false)

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 8)
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 8)
  }

  return (
    <motion.div
      initial={animated ? { opacity: 0, y: -12, scale: 0.96 } : false}
      animate={animated ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={className}
    >
      <Link
        href="/"
        aria-label={`${site.name} — Home`}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false)
          mx.set(0)
          my.set(0)
        }}
        className="group relative flex items-center gap-3"
      >
        {/* Glow under the mark */}
        <motion.span
          aria-hidden
          className="absolute -inset-2 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(60% 60% at 50% 50%, rgba(0, 255, 102, 0.28), transparent 70%)',
          }}
        />
        <motion.div
          style={{ x: sx, y: sy, rotateX: hovered ? -2 : 0, rotateY: hovered ? 2 : 0 }}
          className="relative h-11 w-14 sm:h-12 sm:w-16 shrink-0 drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
        >
          <Image
            src="/images/logo.png"
            alt="Nasrullah Enterprises logo"
            width={180}
            height={132}
            priority
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.06]"
            draggable={false}
          />
        </motion.div>

        {/* Wordmark text (used only on light/overlay contexts as a fallback anchor) */}
        <span className="sr-only">{site.name}</span>
      </Link>
    </motion.div>
  )
}
