'use client'

import Link from 'next/link'
import { Home, ArrowLeft, MessageCircle } from 'lucide-react'
import Background3D from '@/components/Background3D'
import { whatsappLink } from '@/data/site'

export default function NotFound() {
  return (
    <>
      <Background3D />
      <div className="flex min-h-screen items-center justify-center px-4 pt-20">
        <div className="card-surface mx-auto max-w-lg p-10 text-center">
          <p className="font-display text-8xl font-bold text-store-glow/20">404</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white">Page Not Found</h1>
          <p className="mx-auto mt-3 max-w-sm text-gray-400">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you
            back on track.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn-primary gap-2 px-6 py-3 text-sm">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="btn-ghost gap-2 px-6 py-3 text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </button>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline gap-2 px-6 py-3 text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
