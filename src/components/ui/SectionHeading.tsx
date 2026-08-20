import Reveal from '@/components/ui/Reveal'

/**
 * Consistent section heading used across every page — one design language.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
}) {
  const alignCls = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <Reveal className={`mb-12 max-w-3xl ${alignCls}`}>
      {eyebrow && (
        <span className="chip mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-store-glow" aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-gray-400">{description}</p>}
    </Reveal>
  )
}
