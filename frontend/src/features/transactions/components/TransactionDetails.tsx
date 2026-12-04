import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { formatCurrency, formatDateTime } from '@/lib/formatters';
import type { Transaction } from '@/types';

export interface TransactionDetailsProps {
  transaction: Transaction;
  currency?: string;
}

export const TransactionDetails = ({ transaction, currency = 'USD' }: TransactionDetailsProps) => {
  const isIncome = transaction.type === 'INCOME';

  return (
    <div className="detail-grid">
      <Card title="Transaction details">
        <div className="summary-list">
          <div className="summary-row">
            <span>Description</span>
            <span className="cell-strong">{transaction.description}</span>
          </div>
          <div className="summary-row">
            <span>Type</span>
            <Badge variant={isIncome ? 'success' : 'danger'}>
              {isIncome ? 'Income' : 'Expense'}
            </Badge>
          </div>
          <div className="summary-row">
            <span>Category</span>
            <span>{transaction.category?.name ?? 'Uncategorized'}</span>
          </div>
          <div className="summary-row">
            <span>Date</span>
            <span>{formatDateTime(transaction.date)}</span>
          </div>
          <div className="summary-row">
            <span>Created</span>
            <span className="cell-muted">{formatDateTime(transaction.createdAt)}</span>
          </div>
          <div className="summary-row">
            <span>Last updated</span>
            <span className="cell-muted">{formatDateTime(transaction.updatedAt)}</span>
          </div>
        </div>
      </Card>

      <Card title="Amount">
        <div className="summary-list">
          <div className="summary-row">
            <span>Gross amount</span>
            <span>{formatCurrency(transaction.amount, currency)}</span>
          </div>
          <div className="summary-row total">
            <span>{isIncome ? 'Money in' : 'Money out'}</span>
            <span className={isIncome ? 'amount-income' : 'amount-expense'}>
              {isIncome ? '+' : '−'}
              {formatCurrency(transaction.amount, currency)}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TransactionDetails;
