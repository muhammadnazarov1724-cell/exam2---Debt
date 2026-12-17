import { useTranslation } from 'react-i18next'

export default function DebtChart() {
  const { t, i18n } = useTranslation()
  const months = Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat(i18n.resolvedLanguage || 'ru', { month: 'short' }).format(new Date(2026, index, 1)),
  )

  return (
    <section className="dashboard-panel chart-panel">
      <div className="panel-header">
        <h2>{t('overview')}</h2>
        <button className="year-select" type="button">2026 <span>⌄</span></button>
      </div>
      <div className="chart-legend">
        <span><i className="legend-dot legend-green" />{t('lent')}</span>
        <span><i className="legend-dot legend-red" />{t('borrowed')}</span>
      </div>
      <div className="chart-area">
        <div className="chart-y-axis"><span>5k</span><span>4k</span><span>3k</span><span>2k</span><span>1k</span><span>0</span></div>
        <svg className="chart-plot" viewBox="0 0 780 260" preserveAspectRatio="none" role="img" aria-label={t('overview')}>
          {[8, 56, 104, 152, 200, 248].map((y) => <line className="chart-gridline" key={y} x1="0" y1={y} x2="780" y2={y} />)}
          <path className="plot-green" d="M0 248 C70 248 95 248 145 247 S245 248 290 247 S390 248 435 242 S540 248 585 246 S620 244 638 24 S678 247 710 247 S755 248 780 247" />
          <path className="plot-red" d="M0 248 C70 248 95 248 145 247 S245 248 290 247 S390 248 435 248 S540 248 585 248 S620 248 638 230 S678 248 710 247 S755 248 780 247" />
          <circle className="plot-point-green" cx="638" cy="24" r="4" />
          <circle className="plot-point-red" cx="638" cy="230" r="4" />
        </svg>
        <div className="chart-x-axis">{months.map((month, index) => <span key={index}>{month}</span>)}</div>
      </div>
    </section>
  )
}
