import { useTranslation } from 'react-i18next'

export default function DashboardHeader() {
  const { t } = useTranslation()
  return (
    <>
      <header className="dashboard-topbar">
        <button className="topbar-menu" type="button" aria-label={t('openMenu')}>☰</button>
        <div className="topbar-actions">
          <button type="button" className="topbar-icon" aria-label={t('language')}>文</button>
          <button type="button" className="topbar-icon notification-icon" aria-label={t('notifications')}>♧<span>2</span></button>
          <div className="topbar-avatar">A</div>
        </div>
      </header>
      <div className="sync-banner"><span className="sync-symbol">⟳</span><span>{t('syncChanges')}</span><span className="sync-count">7</span><span className="sync-refresh">⟳</span><span className="sync-close">×</span></div>
    </>
  )
}
