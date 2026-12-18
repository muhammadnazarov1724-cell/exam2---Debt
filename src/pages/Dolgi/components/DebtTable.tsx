import { useTranslation } from 'react-i18next'
import Icon from '../../Dashboard/components/Icon'

const debts = [
  { name: 'acqafc', amount: '-32', percent: 100, day: 21, month: 10, year: 2026, incoming: false },
  { name: 'Umar', amount: '+60', percent: 100, day: 23, month: 9, year: 2026, incoming: true },
  { name: 'QA-Codex-Original-1', amount: '+1', percent: 100, day: 23, month: 9, year: 2026, incoming: true },
  { name: 'собир', amount: '+1 000', percent: 100, day: 22, month: 9, year: 2026, incoming: true },
  { name: 'Tolibjon', amount: '+2 223', percent: 69, day: 22, month: 9, year: 2026, incoming: true, paid: '1 000' },
]

export default function DebtTable() {
  const { t, i18n } = useTranslation()
  const locale = i18n.resolvedLanguage || 'ru'

  return (
    <div className="debt-table-wrap">
      <div className="debt-table-head">
        <span>{t('fullName')}</span>
        <span>{t('amount')}</span>
        <span>{t('progress')}</span>
        <span>{t('repaymentDate')}</span>
        <span aria-label={t('actions')} />
      </div>
      <div className="debt-table-body">
        {debts.map((debt) => (
          <article className="debt-table-row" key={debt.name}>
            <div className="debt-name-cell">
              <span className={`debt-type-icon ${debt.incoming ? 'debt-type-in' : 'debt-type-out'}`}><Icon name={debt.incoming ? 'incoming' : 'outgoing'} /></span>
              <strong>{debt.name}</strong>
            </div>
            <div className={`debt-amount ${debt.incoming ? 'text-green' : 'text-red'}`}>{debt.amount}<span> TJS</span></div>
            <div className="debt-progress-cell">
              <div className="debt-progress-label">{debt.paid && <span>{debt.paid} {t('paid')}</span>}<strong className={debt.incoming ? 'text-green' : 'text-red'}>{debt.percent}%</strong></div>
              <div className={`debt-progress-track ${debt.incoming ? 'progress-in' : 'progress-out'}`}><span style={{ width: `${debt.percent}%` }} /></div>
            </div>
            <div className="debt-date"><span className="calendar-icon">▦</span>{new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(debt.year, debt.month, debt.day))}<span className="date-separator">· ·</span></div>
            <button className="debt-row-menu" type="button" aria-label={`${t('actions')}: ${debt.name}`}><Icon name="more" /></button>
          </article>
        ))}
      </div>
    </div>
  )
}
