import { useTranslation } from 'react-i18next'
import { useDebts } from '../../../hooks/useDebts'
import StatCard from '../../Dashboard/components/StatCard'

export default function DebtSummary() {
  const { t, i18n } = useTranslation()

  const { data: debts, isError } = useDebts()

  const incoming = (debts ?? [])
    .filter((debt) =>
      debt.direction === 'they_owe_me' &&
      debt.currency === 'TJS'
    )
    .reduce((sum, debt) => sum + debt.remaining, 0)

  const outgoing = (debts ?? [])
    .filter((debt) =>
      debt.direction === 'i_owe_them' &&
      debt.currency === 'TJS'
    )
    .reduce((sum, debt) => sum + debt.remaining, 0)

  const balance = incoming - outgoing

  function formatMoney(amount: number) {
    if (!debts) return '—'

    return new Intl.NumberFormat(i18n.language, {
      maximumFractionDigits: 2,
    }).format(amount)
  }

  return (
    <section className="summary-grid debts-summary">
      <StatCard
        title={t('netBalance')}
        amount={formatMoney(balance)}
        tone="balance"
        icon="balance"
      />

      <StatCard
        title={t('owedToYou')}
        amount={formatMoney(incoming)}
        tone="positive"
        icon="incoming"
      />

      <StatCard
        title={t('youOwe')}
        amount={formatMoney(outgoing)}
        tone="negative"
        icon="outgoing"
      />

      {isError && (
        <p role="alert">{t('debtUi.loadError')}</p>
      )}
    </section>
  )
}