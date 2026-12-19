import { useTranslation } from 'react-i18next'
import './dolgi.css'
import DebtAdd from './components/DebtAdd'
import DebtSummary from './components/DebtSummary'
import DebtTable from './components/DebtTable'

export default function Dolgi() {
  const { t } = useTranslation()

  return (
    <main className="dashboard-content debts-page">
      <div className="debts-title-row">
        <h1>ADL 5:8</h1>

        <div className="debts-actions">
          <button
            className="export-button"
            type="button"
            disabled
          >
            ↓ {t('export')}
          </button>

          <button
            className="quick-payment-button"
            type="button"
            disabled
          >
            ＄ {t('quickPayment')}
          </button>
        </div>
      </div>

      <DebtSummary />

      <section className="debt-list-panel">
        <DebtTable />
      </section>

      <DebtAdd />
    </main>
  )
}