import type { ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  spark: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </>
  ),
  chart: <path d="M3 20h18M6 16V9M11 16V5M16 16v-4M21 16V8" />,
  chip: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h6v6H9z" />
    </>
  ),
}

export function Icon({ name, size = 32 }: { name?: string | null; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" className="icon">
      {paths[name ?? ''] ?? paths.spark}
    </svg>
  )
}
