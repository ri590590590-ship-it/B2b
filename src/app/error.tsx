'use client'

import { useEffect } from 'react'
import Button from '@/components/ui/Button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="card-surface max-w-md p-10 text-center">
        <span className="text-5xl" aria-hidden>
          ⚠️
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold text-white">Something went wrong</h2>
        <p className="mt-3 text-gray-400">We apologize for the inconvenience. Please try again.</p>
        <div className="mt-6 flex justify-center">
          <Button onClick={() => reset()}>Try again</Button>
        </div>
      </div>
    </div>
  )
}
