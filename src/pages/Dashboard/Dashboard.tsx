import { useTranslation } from 'react-i18next'
import StatCard from './components/StatCard'
import DebtChart from './components/DebtChart'
import RecentPayments from './components/RecentPayments'
import Icon from './components/Icon'
import { useUserStore } from '../../store/useUserStore'

export default function Dashboard() {
  const { t } = useTranslation()
  const user = useUserStore((state) => state.user)

  return (
    <main className="dashboard-content">
          <div className="dashboard-welcome"><h1>{t('welcome', { name: user?.name ?? '' })}</h1><button className="quick-add" type="button" aria-label={t('addDebt')}><Icon name="plus" /></button></div>
          <section className="summary-grid" aria-label={t('dashboard')}>
            <StatCard title={t('netBalance')} amount="3 252" tone="balance" icon="balance" />
            <StatCard title={t('owedToYou')} amount="3 284" tone="positive" icon="incoming" />
            <StatCard title={t('youOwe')} amount="32" tone="negative" icon="outgoing" />
          </section>
          <section className="dashboard-panels">
            <DebtChart />
            <RecentPayments />
          </section>
          <footer className="dashboard-footer"><span>© 2026 Debtly</span><span>{t('footer')}</span></footer>
    </main>
  )
}
