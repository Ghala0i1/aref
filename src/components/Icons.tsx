import type { ReactNode } from 'react'

export type IconName =
  | 'spark'
  | 'pill'
  | 'interaction'
  | 'bot'
  | 'clinic'
  | 'languages'
  | 'elder'
  | 'chat'
  | 'search'
  | 'barcode'
  | 'shield'
  | 'print'
  | 'alert'
  | 'heart'
  | 'route'
  | 'value'
  | 'idea'
  | 'ready'

const paths: Record<IconName, ReactNode> = {
  spark: (
    <>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  pill: (
    <>
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <path d="M12 8v8" />
    </>
  ),
  interaction: (
    <>
      <path d="M7 7h6a4 4 0 0 1 0 8H9" />
      <path d="M17 17H11a4 4 0 0 1 0-8h4" />
      <path d="M8 5 6 7l2 2M16 19l2-2-2-2" />
    </>
  ),
  bot: (
    <>
      <rect x="5" y="8" width="14" height="11" rx="4" />
      <path d="M12 8V5M9 13h.01M15 13h.01M9 16h6" />
    </>
  ),
  clinic: (
    <>
      <path d="M4 20V9l8-5 8 5v11" />
      <path d="M10 20v-6h4v6M12 9v4M10 11h4" />
    </>
  ),
  languages: (
    <>
      <path d="M4 6h9M8.5 6c0 6-3 9-5 10M7 10c1.2 1.6 3 3 5.2 3.8" />
      <path d="M13 20l4-9 4 9M14.4 17h5.2" />
    </>
  ),
  elder: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M6 19c.8-2.8 3-4.2 6-4.2S17.2 16.2 18 19" />
    </>
  ),
  chat: (
    <>
      <path d="M5 16.5 4 20l3.6-1.4A8 8 0 1 0 5 16.5Z" />
      <path d="M8 11h8M8 14h5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="m16 16 4 4" />
    </>
  ),
  barcode: (
    <>
      <path d="M4 7v10M7 7v10M10 7v10M13 7v10M16 7v10M20 7v10" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4.2 2.8 7 7 9 4.2-2 7-4.8 7-9V6l-7-3Z" />
      <path d="M9 12.2 11 14l4-4.2" />
    </>
  ),
  print: (
    <>
      <path d="M7 8V4h10v4" />
      <path d="M6 16H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1" />
      <rect x="7" y="14" width="10" height="6" rx="1" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4 3 19h18L12 4Z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  heart: (
    <>
      <path d="M12 19s-7-4.2-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.8-7 9-7 9Z" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="18" r="2" />
      <path d="M8 7c6 0 4 10 10 10" />
    </>
  ),
  value: (
    <>
      <path d="M12 3v18M16 7.5c0-1.6-1.8-3-4-3s-4 1.2-4 3 1.6 2.6 4 3 4 1.3 4 3-1.8 3-4 3-4-1.4-4-3" />
    </>
  ),
  idea: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M8 14a5 5 0 1 1 8 0c-.8.8-1.5 1.5-1.5 3h-5c0-1.5-.7-2.2-1.5-3Z" />
    </>
  ),
  ready: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 3v4M16 3v4M8 12l2.2 2.2L16 9" />
    </>
  ),
}

export function Icon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

export function IconBadge({ name, tone = 'green' }: { name: IconName; tone?: 'green' | 'red' | 'amber' }) {
  const toneClass =
    tone === 'red' ? 'bg-alert-soft text-alert' : tone === 'amber' ? 'bg-warn-soft text-warn' : 'bg-pharma-light text-pharma-dark'
  return (
    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${toneClass}`}>
      <Icon name={name} />
    </span>
  )
}
