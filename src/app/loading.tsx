'use client'

import { motion } from 'framer-motion'

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="mx-auto mb-5 h-14 w-14 rounded-full border-4 border-store-glow/15 border-t-store-glow shadow-glow-green"
        />
        <p className="text-sm text-gray-400">Loading the showroom…</p>
      </div>
    </div>
  )
}
