import { formatCurrency } from '@/lib/formatters';
import type { ExpenseCategoryPoint } from '../dashboardTypes';

export interface ExpenseChartProps {
  data: ExpenseCategoryPoint[];
  currency?: string;
}

export const ExpenseChart = ({ data, currency = 'USD' }: ExpenseChartProps) => {
  const total = data.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Expenses by category</h3>
          <p className="card-subtitle">Where your money went</p>
        </div>
      </div>
      <div className="card-body">
        {data.length === 0 ? (
          <p className="cell-muted">No expenses recorded yet.</p>
        ) : (
          <div className="category-bars">
            {data.map((item) => (
              <div className="category-bar-row" key={item.categoryId ?? item.name}>
                <div className="category-bar-head">
                  <span>{item.name}</span>
                  <span className="cell-muted">{formatCurrency(item.amount, currency)}</span>
                </div>
                <div className="category-bar-track">
                  <div
                    className="category-bar-fill"
                    style={{
                      width: `${total > 0 ? Math.max(4, (item.amount / total) * 100) : 0}%`,
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseChart;
