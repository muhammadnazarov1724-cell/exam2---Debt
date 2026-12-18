import { useTranslation } from 'react-i18next'
import Icon from './Icon'

const payments = [
  { name: 'Мухаммад', day: 24, time: '14:22', amount: '+120', incoming: true },
  { name: 'Tolibjon', day: 24, time: '12:14', amount: '+1 000', incoming: true },
  { name: 'tolib', day: 22, time: '12:13', amount: '+300', incoming: true },
  { name: 'muhammad', day: 22, time: '12:13', amount: '−150', incoming: false },
  { name: 'tolib', day: 21, time: '19:54', amount: '+190', incoming: true },
]

export default function RecentPayments() {
  const { t, i18n } = useTranslation()
  const dateLocale = i18n.resolvedLanguage || 'ru'

  return (
    <section className="dashboard-panel payments-panel">
      <div className="panel-header"><h2>{t('recentPayments')}</h2><button className="panel-more" type="button" aria-label={t('more')}><Icon name="more" /></button></div>
      <div className="payments-list">
        {payments.map((payment, index) => (
          <article className="payment-item" key={`${payment.name}-${index}`}>
            <span className={`payment-icon ${payment.incoming ? 'payment-in' : 'payment-out'}`}><Icon name={payment.incoming ? 'incoming' : 'outgoing'} /></span>
            <div className="payment-description">
              <strong>{payment.name}</strong>
              <span>{new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(2026, 9, payment.day))} · {payment.time}</span>
            </div>
            <div className="payment-result">
              <strong className={payment.incoming ? 'text-green' : 'text-red'}>{payment.amount}</strong>
              <span className={payment.incoming ? 'payment-label label-in' : 'payment-label label-out'}>{payment.incoming ? t('incoming') : t('outgoing')}</span>
            </div>
          </article>
        ))}
      </div>
      <button className="all-payments-button" type="button">{t('viewAll')} <Icon name="arrowRight" /></button>
    </section>
  )
}
