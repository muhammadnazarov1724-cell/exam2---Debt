import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { PaymentType } from '../../../api/debts'
import Icon from './Icon'
import './recent-payments.css'

type Row = PaymentType & {
  name: string
  currency: string
  incoming: boolean
}

type Props = {
  payments: Row[]
  loading: boolean
  error: boolean
  showAll: boolean
  onToggle: () => void
  onRetry: () => void
}

export default function RecentPaymentsView({
  payments, loading, error, showAll, onToggle, onRetry,
}: Props) {
  const { t, i18n } = useTranslation()
  const locale = i18n.resolvedLanguage || i18n.language
  const date = new Intl.DateTimeFormat(locale, {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  })
  const money = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })
  const rows = showAll ? payments : payments.slice(0, 5)

  return (
    <section className="dashboard-panel payments-panel recent-payments">
      <div className="panel-header">
        <h2>{t(showAll ? 'viewAll' : 'recentPayments')}</h2>
      </div>
      <div className="payments-list" aria-busy={loading && !error}>
        {error ? (
          <div className="payment-state" role="alert">
            {t('paymentFeed.error')}
            <button type="button" onClick={onRetry}>{t('paymentFeed.retry')}</button>
          </div>
        ) : loading ? (
          <div className="payment-state" role="status">{t('paymentFeed.loading')}</div>
        ) : !rows.length ? (
          <div className="payment-state"><Icon name="balance" />{t('debtDetails.empty')}</div>
        ) : rows.map(payment => (
          <Link className="payment-item" key={payment.id} to={`/dolgi/${payment.debt_id}`}>
            <span className={`payment-icon ${payment.incoming ? 'payment-in' : 'payment-out'}`}>
              <Icon name={payment.incoming ? 'incoming' : 'outgoing'} />
            </span>
            <div className="payment-description">
              <strong title={payment.name}>{payment.name || t('paymentFeed.unknown')}</strong>
              <time dateTime={payment.paid_at}>{date.format(new Date(payment.paid_at))}</time>
            </div>
            <div className="payment-result">
              <strong className={payment.incoming ? 'text-green' : 'text-red'}>
                {payment.incoming ? '+' : '−'}{money.format(Number(payment.amount))} <small>{payment.currency}</small>
              </strong>
              <span className={`payment-label ${payment.incoming ? 'label-in' : 'label-out'}`}>
                {t(payment.incoming ? 'incoming' : 'outgoing')}
              </span>
            </div>
          </Link>
        ))}
      </div>
      {!loading && !error && payments.length > 5 && (
        <button className="all-payments-button" type="button" aria-expanded={showAll} onClick={onToggle}>
          {t(showAll ? 'paymentFeed.less' : 'viewAll')} <Icon name="arrowRight" />
        </button>
      )}
    </section>
  )
}
