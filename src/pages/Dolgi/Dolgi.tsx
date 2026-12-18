import { useTranslation } from 'react-i18next'
import StatCard from '../Dashboard/components/StatCard'
import Icon from '../Dashboard/components/Icon'
import DebtFilters from './components/DebtFilters'
import DebtTable from './components/DebtTable'
import './dolgi.css'

export default function Dolgi() {
  const { t } = useTranslation()
  return (
    <main className="dashboard-content debts-page">
      <div className="debts-title-row">
        <h1>ADL 5:8</h1>
        <div className="debts-actions">
          <button type="button" className="export-button"><span>↓</span>{t('export')}</button>
          <button type="button" className="quick-payment-button"><span>＄</span>{t('quickPayment')}</button>
        </div>
      </div>
      <section className="summary-grid debts-summary" aria-label={t('debtSummary')}>
        <StatCard title={t('netBalance')} amount="3 252" tone="balance" icon="balance" />
        <StatCard title={t('owedToYou')} amount="3 284" tone="positive" icon="incoming" />
        <StatCard title={t('youOwe')} amount="32" tone="negative" icon="outgoing" />
      </section>
      <section className="debt-list-panel">
        <DebtFilters />
        <DebtTable />
      </section>
      <button className="quick-add" type="button" aria-label={t('addDebt')}><Icon name="plus" /></button>
    </main>
  )
}
