import Icon, { type IconName } from './Icon'

type StatCardProps = {
  title: string
  amount: string
  tone: 'balance' | 'positive' | 'negative'
  icon: IconName
}

export default function StatCard({ title, amount, tone, icon }: StatCardProps) {
  return (
    <article className={`summary-card summary-${tone}`}>
      <span className="summary-icon"><Icon name={icon} /></span>
      <div className="summary-copy">
        <p>{title}</p>
        <strong>{amount}<span>TJS</span></strong>
      </div>
    </article>
  )
}
