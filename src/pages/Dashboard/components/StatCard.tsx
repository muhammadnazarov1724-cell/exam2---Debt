type StatCardProps = {
  title: string
  amount: string
  tone: 'balance' | 'positive' | 'negative'
  icon: string
}

export default function StatCard({ title, amount, tone, icon }: StatCardProps) {
  return (
    <article className={`summary-card summary-${tone}`}>
      <span className="summary-icon" aria-hidden="true">{icon}</span>
      <div className="summary-copy">
        <p>{title}</p>
        <strong>{amount}<span>TJS</span></strong>
      </div>
    </article>
  )
}
