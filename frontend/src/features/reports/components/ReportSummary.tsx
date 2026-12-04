import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import StatCard from '@/features/dashboard/components/StatCard';
import RevenueChart from '@/features/dashboard/components/RevenueChart';
import { formatCurrency, formatPercent } from '@/lib/formatters';
import type { ReportData } from '../reportsTypes';

export interface ReportSummaryProps {
  data: ReportData;
  currency?: string;
}

export const ReportSummary = ({ data, currency = 'USD' }: ReportSummaryProps) => {
  const { totals, byCategory, monthly } = data;

  return (
    <>
      <div className="stat-grid">
        <StatCard
          label="Income"
          icon="↑"
          value={formatCurrency(totals.income, currency)}
          hint={`Avg ${formatCurrency(totals.averageIncome, currency)}`}
          tone="positive"
        />
        <StatCard
          label="Expenses"
          icon="↓"
          value={formatCurrency(totals.expense, currency)}
          hint={`Avg ${formatCurrency(totals.averageExpense, currency)}`}
          tone="negative"
        />
        <StatCard
          label="Net cash flow"
          icon="◈"
          value={formatCurrency(totals.net, currency)}
          tone={totals.net >= 0 ? 'positive' : 'negative'}
        />
        <StatCard
          label="Transactions"
          icon="⇄"
          value={String(totals.transactionCount)}
          hint="Within selected range"
        />
      </div>

      <div className="charts-grid">
        <RevenueChart data={monthly} currency={currency} />

        <Card title="Breakdown by category" subtitle="Share of each category">
          {byCategory.length === 0 ? (
            <p className="cell-muted">No transactions in this range.</p>
          ) : (
            <div className="category-bars">
              {byCategory.map((item) => (
                <div className="category-bar-row" key={`${item.type}-${item.categoryId ?? item.name}`}>
                  <div className="category-bar-head">
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: item.color,
                          display: 'inline-block',
                        }}
                      />
                      {item.name}
                      <Badge variant={item.type === 'INCOME' ? 'success' : 'danger'}>
                        {item.type === 'INCOME' ? 'In' : 'Out'}
                      </Badge>
                    </span>
                    <span className="cell-muted">
                      {formatCurrency(item.amount, currency)} · {formatPercent(item.percentage)}
                    </span>
                  </div>
                  <div className="category-bar-track">
                    <div
                      className="category-bar-fill"
                      style={{ width: `${Math.max(2, item.percentage)}%`, background: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </>
  );
};

export default ReportSummary;
