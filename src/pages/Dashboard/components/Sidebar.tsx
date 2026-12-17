import { useTranslation } from 'react-i18next'

const links = [
  { key: 'dashboard', icon: '▦', active: true },
  { key: 'debts', icon: '▣' },
  { key: 'archive', icon: '▤' },
  { key: 'contacts', icon: '♧' },
  { key: 'folders', icon: '▱' },
  { key: 'users', icon: '♙' },
]

export default function Sidebar() {
  const { t } = useTranslation()

  return (
    <aside className="dashboard-sidebar">
      <a className="sidebar-brand" href="#" aria-label="Debtly">
        <span className="brand-icon">D</span>
        <span>debtly</span>
      </a>
      <p className="sidebar-caption">ADL 5:8</p>
      <nav className="sidebar-navigation" aria-label={t('mainNavigation')}>
        {links.map((link) => (
          <a className={`sidebar-link${link.active ? ' sidebar-link-active' : ''}`} href="#" key={link.key}>
            <span className="sidebar-link-icon" aria-hidden="true">{link.icon}</span>
            <span>{t(link.key)}</span>
            {link.key === 'debts' && <span className="sidebar-badge">8</span>}
          </a>
        ))}
      </nav>
      <div className="sidebar-user">
        <div className="user-avatar">A</div>
        <div className="sidebar-user-copy"><strong>Abuumar</strong><span>{t('owner')}</span></div>
        <span className="user-chevron">›</span>
      </div>
    </aside>
  )
}
