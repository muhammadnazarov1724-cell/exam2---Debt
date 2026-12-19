import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { DebtType, PaymentType } from '../../../api/debts'
import Icon from '../../Dashboard/components/Icon'
import '../debt-ui.css'
import '../debt-details.css'

type Props = {
  debt: DebtType
  name: string
  payments: PaymentType[]
  remaining: number
  canReopen: boolean
  onEdit: () => void
  onReopen: () => void
  busy: boolean
  error: boolean
  onPayment: (event: FormEvent<HTMLFormElement>) => void
}

export default function DebtDetailsView({
  debt, name, payments, remaining, canReopen, onEdit, onReopen, busy, error, onPayment,
}: Props) {
  const { t, i18n } = useTranslation()
  const incoming = debt.direction === 'they_owe_me'
  const closed = debt.status === 'paid'
  const total = Number(debt.amount)
  const percent = total ? Math.round(100 * remaining / total) : 0
  const money = new Intl.NumberFormat(i18n.language, { maximumFractionDigits: 2 })
  const date = (value: string) => new Date(value).toLocaleDateString(i18n.language)

  return (
    <main className="dashboard-content debts-page debt-details">
      <div className="dd-toolbar">
        <Link to="/dolgi" aria-label={t('debtDetails.back')}><Icon name="arrowRight" /></Link>
        <div>
          <h1>{t('debtDetails.title')}</h1>
          <small>{name}</small>
        </div>
        <div className="dd-buttons">
          <button onClick={onEdit} disabled={busy}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M3 21h18M4 17l1-5L16 1l5 5-11 11-6 1zM13 4l5 5"/>
            </svg>
            {t('debtUi.edit')}
          </button>
          {closed && (
            <button className="dd-reopen" disabled={busy || !canReopen}
              title={!canReopen ? t('debtDetails.covered') : undefined} onClick={onReopen}>
              {t('debtDetails.reopen')}
            </button>
          )}
        </div>
      </div>
      {error && <p role="alert">{t('debtUi.saveError')}</p>}
      <div className="dd-grid">
        <div className="dd-column">
          <section className="dd-card dd-balance" data-incoming={incoming}>
            <div className="dd-person">
              <span><Icon name={incoming ? 'incoming' : 'outgoing'} /></span>
              <div>
                <h2>{name}</h2>
                <small>{t(incoming ? 'owedToYou' : 'youOwe')}</small>
              </div>
              <b data-closed={closed}>{t(closed ? 'debtDetails.closed' : 'debtDetails.active')}</b>
            </div>
            <div className="dd-amount">
              {incoming ? '+' : '−'} {money.format(remaining)} <small>{debt.currency}</small>
            </div>
            <div className="dd-ratio">
              <small>{money.format(remaining)} / {money.format(total)}</small>
              <strong>{percent}%</strong>
            </div>
            <progress aria-label={t('debtUi.remaining')} max={100} value={percent} />
            <div className="dd-totals">
              <div><small>{t('paid')}</small>{money.format(total - remaining)}</div>
              <div><small>{t('debtDetails.total')}</small>{money.format(total)}</div>
            </div>
          </section>
          <section className="dd-card">
            <h2>{t('debtDetails.details')}</h2>
            <dl>
              <div><dt>{t('debtDetails.created')}</dt><dd>{date(debt.created_at)}</dd></div>
              <div><dt>{t('repaymentDate')}</dt>
                <dd>{debt.due_date ? date(debt.due_date.slice(0, 10) + 'T00:00:00') : '—'}</dd>
              </div>
              {debt.description && <div><dt>{t('debtUi.description')}</dt><dd>{debt.description}</dd></div>}
            </dl>
          </section>
        </div>
        <section className="dd-card dd-payments">
          <div className="dd-header">
            <h2>{t('debtDetails.payments')} ({payments.length})</h2>
            {!closed && <>
              <button disabled aria-label={t('debtDetails.unavailable')} title={t('debtDetails.unavailable')}>−</button>
              <button popoverTarget="dd-payment" disabled={busy || !remaining} aria-label={t('debtDetails.add')}>+</button>
            </>}
          </div>
          {!closed && (
            <form id="dd-payment" popover="auto" onSubmit={onPayment}>
              <h2>{t('debtDetails.add')}</h2>
              <label>{t('amount')} ({debt.currency})
                <input name="amount" type="number" min="0.01" step="0.01" max={remaining} required />
              </label>
              {error && <p role="alert">{t('debtUi.saveError')}</p>}
              <button disabled={busy}>{t('debtDetails.add')}</button>
            </form>
          )}
          {payments.length === 0 ? (
            <div className="dd-empty"><Icon name="balance" />{t('debtDetails.empty')}</div>
          ) : (
            <ul>
              {payments.map(payment => (
                <li key={payment.id}>
                  <div>{date(payment.paid_at)}<small>{payment.note}</small></div>
                  <strong>{money.format(Number(payment.amount))} {debt.currency}</strong>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
