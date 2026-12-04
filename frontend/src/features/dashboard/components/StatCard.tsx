export interface StatCardProps {
  label: string;
  value: string;
  icon?: string;
  hint?: string;
  tone?: 'default' | 'positive' | 'negative';
}

export const StatCard = ({ label, value, icon, hint, tone = 'default' }: StatCardProps) => (
  <div className="stat-card">
    <div className="stat-label">
      {icon && <span aria-hidden="true">{icon}</span>}
      <span>{label}</span>
    </div>
    <div className={`stat-value ${tone === 'positive' ? 'positive' : tone === 'negative' ? 'negative' : ''}`.trim()}>
      {value}
    </div>
    {hint && <div className="stat-sub">{hint}</div>}
  </div>
);

export default StatCard;
