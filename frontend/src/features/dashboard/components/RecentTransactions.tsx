import { Link } from 'react-router-dom';
import { routePaths } from '@/routes/routePaths';
import { formatCurrency, formatDate } from '@/lib/formatters';
import type { RecentTransaction } from '../dashboardTypes';

export interface RecentTransactionsProps {
  transactions: RecentTransaction[];
  currency?: string;
}

export const RecentTransactions = ({ transactions, currency = 'USD' }: RecentTransactionsProps) => {
  if (transactions.length === 0) {
    return <p className="cell-muted">No transactions yet. Add your first one to get started.</p>;
  }

  return (
    <div className="recent-list">
      {transactions.map((transaction) => {
        const isIncome = transaction.type === 'INCOME';
        const color = transaction.category?.color ?? (isIncome ? '#16a34a' : '#dc2626');

        return (
          <Link
            to={routePaths.transactionDetails(transaction.id)}
            className="recent-item"
            key={transaction.id}
          >
            <div className="recent-item-main">
              <div
                className="recent-avatar"
                style={{ background: `${color}1a`, color }}
                aria-hidden="true"
              >
                {isIncome ? '↑' : '↓'}
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="recent-title">{transaction.description}</div>
                <div className="recent-meta">
                  {transaction.category?.name ?? 'Uncategorized'} · {formatDate(transaction.date)}
                </div>
              </div>
            </div>
            <div className={isIncome ? 'amount-income' : 'amount-expense'}>
              {isIncome ? '+' : '−'}
              {formatCurrency(transaction.amount, currency)}
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default RecentTransactions;
