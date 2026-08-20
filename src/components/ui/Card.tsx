import { ReactNode } from 'react'
import { motion } from 'framer-motion'

type CardProps = {
  children: ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.01 } : undefined}
      className={`card-surface overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  )
}
