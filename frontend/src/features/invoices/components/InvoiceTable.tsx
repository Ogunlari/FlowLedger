import Dropdown from '@/components/ui/Dropdown';
import { formatCurrency, formatDate } from '@/lib/formatters';
import type { Invoice } from '@/types';
import InvoiceStatusBadge from './InvoiceStatusBadge';

export interface InvoiceTableProps {
  invoices: Invoice[];
  currency?: string;
  onView: (invoice: Invoice) => void;
  onDelete: (invoice: Invoice) => void;
}

export const InvoiceTable = ({ invoices, currency = 'USD', onView, onDelete }: InvoiceTableProps) => (
  <div className="table-wrap">
    <table className="data-table">
      <thead>
        <tr>
          <th>Number</th>
          <th>Client</th>
          <th>Status</th>
          <th>Issued</th>
          <th>Due</th>
          <th style={{ textAlign: 'right' }}>Total</th>
          <th style={{ textAlign: 'right' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {invoices.map((invoice) => (
          <tr key={invoice.id}>
            <td>
              <button
                type="button"
                className="cell-strong"
                style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }}
                onClick={() => onView(invoice)}
              >
                {invoice.number}
              </button>
            </td>
            <td>
              <div className="cell-strong">{invoice.clientName}</div>
              {invoice.clientEmail && <div className="cell-muted">{invoice.clientEmail}</div>}
            </td>
            <td>
              <InvoiceStatusBadge status={invoice.status} />
            </td>
            <td className="cell-muted">{formatDate(invoice.issueDate)}</td>
            <td className="cell-muted">{formatDate(invoice.dueDate)}</td>
            <td style={{ textAlign: 'right' }} className="cell-strong">
              {formatCurrency(invoice.total, currency)}
            </td>
            <td>
              <div className="table-actions">
                <Dropdown
                  trigger={<span style={{ fontSize: 18, color: 'var(--color-muted)' }}>⋯</span>}
                  items={[
                    { label: 'View', onClick: () => onView(invoice) },
                    { label: 'Delete', danger: true, onClick: () => onDelete(invoice) },
                  ]}
                />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default InvoiceTable;
