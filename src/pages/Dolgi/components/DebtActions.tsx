import { useId, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../../Dashboard/components/Icon'

type Props = {
  name: string
  onEdit: () => void
}

export default function DebtActions({ name, onEdit }: Props) {
  const { t } = useTranslation()
  const menuId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  useLayoutEffect(() => {
    const trigger = triggerRef.current
    const menu = menuRef.current
    if (!open || !trigger || !menu) return

    function positionMenu() {
      if (!trigger || !menu) return
      const rect = trigger.getBoundingClientRect()
      const gap = 6
      const left = Math.min(rect.right, document.documentElement.clientWidth - gap) - menu.offsetWidth
      const below = rect.bottom + gap
      const top = below + menu.offsetHeight + gap <= window.innerHeight
        ? below
        : rect.top - menu.offsetHeight - gap
      menu.style.left = Math.max(gap, left) + 'px'
      menu.style.top = Math.max(gap, top) + 'px'
    }

    positionMenu()
    window.addEventListener('scroll', positionMenu, true)
    window.addEventListener('resize', positionMenu)
    return () => {
      window.removeEventListener('scroll', positionMenu, true)
      window.removeEventListener('resize', positionMenu)
    }
  }, [open])

  return (
    <div className="debt-actions-cell">
      <button
        type="button"
        className="debt-more"
        ref={triggerRef}
        aria-label={`${t('actions')} · ${name}`}
        popoverTarget={menuId}
      >
        <Icon name="more" />
      </button>
      <div
        id={menuId}
        ref={menuRef}
        popover="auto"
        className="debt-edit-menu"
        onToggle={(event) => setOpen(event.newState === 'open')}
        style={{ visibility: open ? 'visible' : 'hidden' }}
      >
        <button
          type="button"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={onEdit}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"
            strokeLinecap="round" aria-hidden="true">
            <path d="M12 4H7a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4v-5" />
            <path d="m9 12 9-9a2.12 2.12 0 0 1 3 3l-9 9-4 1zM16 5l3 3" />
          </svg>
          {t('debtUi.edit')}
        </button>
      </div>
    </div>
  )
}
