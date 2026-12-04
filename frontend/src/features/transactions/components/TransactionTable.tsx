import Badge from '@/components/ui/Badge';
import Dropdown from '@/components/ui/Dropdown';
import { formatCurrency, formatDate } from '@/lib/formatters';
import type { Transaction } from '@/types';

export interface TransactionTableProps {
  transactions: Transaction[];
  currency?: string;
  onView: (transaction: Transaction) => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

export const TransactionTable = ({
  transactions,
  currency = 'USD',
  onView,
  onEdit,
  onDelete,
}: TransactionTableProps) => (
  <div className="table-wrap">
    <table className="data-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Category</th>
          <th>Type</th>
          <th style={{ textAlign: 'right' }}>Amount</th>
          <th style={{ textAlign: 'right' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((transaction) => {
          const isIncome = transaction.type === 'INCOME';
          return (
            <tr
              key={transaction.id}
              className="clickable-row"
              onClick={() => onView(transaction)}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onView(transaction);
                }
              }}
              tabIndex={0}
              aria-label={`View ${transaction.description}`}
            >
              <td className="cell-muted">{formatDate(transaction.date)}</td>
              <td>
                <button
                  type="button"
                  className="cell-strong"
                  style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', textAlign: 'left' }}
                  onClick={(event) => {
                    event.stopPropagation();
                    onView(transaction);
                  }}
                >
                  {transaction.description}
                </button>
              </td>
              <td>
                {transaction.category ? (
                  <Badge variant="neutral">
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: transaction.category.color,
                        display: 'inline-block',
                      }}
                    />
                    {transaction.category.name}
                  </Badge>
                ) : (
                  <span className="cell-muted">Uncategorized</span>
                )}
              </td>
              <td>
                <Badge variant={isIncome ? 'success' : 'danger'}>
                  {isIncome ? 'Income' : 'Expense'}
                </Badge>
              </td>
              <td style={{ textAlign: 'right' }} className={isIncome ? 'amount-income' : 'amount-expense'}>
                {isIncome ? '+' : '−'}
                {formatCurrency(transaction.amount, currency)}
              </td>
              <td>
                <div className="table-actions" onClick={(event) => event.stopPropagation()}>
                  <Dropdown
                    trigger={<span style={{ fontSize: 18, color: 'var(--color-muted)' }}>⋯</span>}
                    items={[
                      { label: 'View', onClick: () => onView(transaction) },
                      { label: 'Edit', onClick: () => onEdit(transaction) },
                      { label: 'Delete', danger: true, onClick: () => onDelete(transaction) },
                    ]}
                  />
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default TransactionTable;
