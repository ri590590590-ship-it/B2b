import { Factory, Cpu, Wrench, Hammer, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/**
 * Icon registry — maps category icon keys from the data layer to
 * Lucide components (server-safe, no dynamic imports needed).
 */
export const iconMap: Record<string, LucideIcon> = {
  Factory,
  Cpu,
  Wrench,
  Hammer,
  ShieldCheck,
}
