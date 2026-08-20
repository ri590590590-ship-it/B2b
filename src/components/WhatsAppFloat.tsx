'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { whatsappLink } from '@/data/site'

/**
 * Floating WhatsApp button — visible on every page, with a pulse ring,
 * tooltip and a smooth entrance. Opens a pre-filled WhatsApp chat.
 */
export default function WhatsAppFloat() {
  const reducedMotion = useReducedMotion()

  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 18 }}
      whileHover={reducedMotion ? undefined : { scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-lg border border-white/10 bg-dark-850/95 px-3 py-2 text-xs font-medium text-white opacity-0 shadow-card backdrop-blur-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us on WhatsApp
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" aria-hidden />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)]">
          <svg viewBox="0 0 32 32" className="h-7 w-7 fill-white" aria-hidden>
            <path d="M16.04 5.5c-5.8 0-10.5 4.7-10.5 10.5 0 1.85.48 3.65 1.4 5.24L5.5 26.5l5.44-1.43a10.4 10.4 0 0 0 5.1 1.35h.01c5.79 0 10.5-4.71 10.5-10.51 0-2.8-1.09-5.44-3.07-7.42a10.43 10.43 0 0 0-7.44-2.99Zm0 19.2a8.6 8.6 0 0 1-4.38-1.2l-.31-.19-3.23.85.86-3.15-.2-.32a8.6 8.6 0 0 1-1.32-4.62c0-4.78 3.88-8.66 8.66-8.66 2.31 0 4.48.9 6.12 2.54a8.6 8.6 0 0 1 2.54 6.12c0 4.78-3.89 8.67-8.67 8.67Zm4.75-6.49c-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.58.13-.17.26-.66.85-.81 1.02-.15.17-.3.19-.56.06-.26-.13-1.09-.4-2.08-1.28-.77-.69-1.29-1.54-1.44-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.58-1.4-.8-1.92-.21-.5-.42-.43-.58-.44h-.5c-.17 0-.45.06-.68.32-.23.26-.89.87-.89 2.12 0 1.25.91 2.46 1.04 2.63.13.17 1.79 2.74 4.35 3.84.61.26 1.08.42 1.45.54.61.19 1.16.16 1.6.1.49-.07 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3Z" />
          </svg>
        </span>
      </span>
    </motion.a>
  )
}
