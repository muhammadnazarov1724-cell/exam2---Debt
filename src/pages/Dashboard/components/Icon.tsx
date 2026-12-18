import type { ReactNode, SVGProps } from 'react'

export type IconName =
  | 'dashboard' | 'debts' | 'archive' | 'contacts' | 'folders' | 'users'
  | 'balance' | 'incoming' | 'outgoing' | 'menu' | 'language' | 'notifications'
  | 'sync' | 'close' | 'more' | 'chevron' | 'plus' | 'arrowRight' | 'search'

type IconProps = SVGProps<SVGSVGElement> & { name: IconName }

const iconPaths: Record<IconName, ReactNode> = {
  dashboard: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></>,
  debts: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 9h18"/><path d="M16 13h5v3h-5a1.5 1.5 0 0 1 0-3Z"/><circle cx="16" cy="14.5" r=".5" fill="currentColor" stroke="none"/></>,
  archive: <><path d="M4 7h16v13H4z"/><path d="M3 4h18v3H3zM9 11h6M9 15h6"/></>,
  contacts: <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.5a3.5 3.5 0 0 1 0 6.8M17 14a5.5 5.5 0 0 1 4.5 5.4"/></>,
  folders: <><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 10h18"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 4 4.9"/></>,
  balance: <><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M15 14h6v3h-6a1.5 1.5 0 0 1 0-3Z"/></>,
  incoming: <><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M15 14h6v3h-6a1.5 1.5 0 0 1 0-3ZM8 15h2"/><path d="m9 3-2 2 2 2"/></>,
  outgoing: <><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M15 14h6v3h-6a1.5 1.5 0 0 1 0-3ZM8 15h2"/><path d="m7 3 2 2-2 2"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  language: <><path d="M4 5h10M9 3v2c0 5-2 8-5 10M6 9c1 2 3 4 6 5M14 20l4-10 4 10M15.5 16h5"/></>,
  notifications: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></>,
  sync: <><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.5-3"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  more: <><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  arrowRight: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
}

export default function Icon({ name, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {iconPaths[name]}
    </svg>
  )
}
