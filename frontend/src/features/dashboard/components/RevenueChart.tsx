import { formatCurrency, formatMonthLabel } from '@/lib/formatters';
import type { MonthlyPoint } from '../dashboardTypes';

export interface RevenueChartProps {
  data: MonthlyPoint[];
  currency?: string;
}

export const RevenueChart = ({ data, currency = 'USD' }: RevenueChartProps) => {
  const max = Math.max(1, ...data.flatMap((point) => [point.income, point.expense]));

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Cash flow</h3>
          <p className="card-subtitle">Income vs expenses over the last 6 months</p>
        </div>
      </div>
      <div className="card-body">
        <div className="bar-chart">
          {data.map((point) => (
            <div className="bar-group" key={point.month}>
              <div className="bar-track">
                <div
                  className="bar income"
                  style={{ height: `${Math.max(1, (point.income / max) * 100)}%` }}
                  title={`Income: ${formatCurrency(point.income, currency)}`}
                />
                <div
                  className="bar expense"
                  style={{ height: `${Math.max(1, (point.expense / max) * 100)}%` }}
                  title={`Expenses: ${formatCurrency(point.expense, currency)}`}
                />
              </div>
              <span className="bar-label">{formatMonthLabel(point.month)}</span>
            </div>
          ))}
        </div>
        <div className="chart-legend">
          <span>
            <span className="legend-dot income" /> Income
          </span>
          <span>
            <span className="legend-dot expense" /> Expenses
          </span>
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;
