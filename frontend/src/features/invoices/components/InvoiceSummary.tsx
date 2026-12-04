import Card from '@/components/ui/Card';
import { formatCurrency, formatDate } from '@/lib/formatters';
import type { Invoice } from '@/types';
import InvoiceStatusBadge from './InvoiceStatusBadge';

export interface InvoiceSummaryProps {
  invoice: Invoice;
  currency?: string;
}

export const InvoiceSummary = ({ invoice, currency = 'USD' }: InvoiceSummaryProps) => (
  <div className="detail-grid">
    <Card title={`Invoice ${invoice.number}`} actions={<InvoiceStatusBadge status={invoice.status} />}>
      <div className="summary-list">
        <div className="summary-row">
          <span>Client</span>
          <span className="cell-strong">{invoice.clientName}</span>
        </div>
        {invoice.clientEmail && (
          <div className="summary-row">
            <span>Email</span>
            <span>{invoice.clientEmail}</span>
          </div>
        )}
        <div className="summary-row">
          <span>Issued</span>
          <span>{formatDate(invoice.issueDate)}</span>
        </div>
        <div className="summary-row">
          <span>Due</span>
          <span>{formatDate(invoice.dueDate)}</span>
        </div>
        <div className="divider" />
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Description</th>
                <th style={{ textAlign: 'center' }}>Qty</th>
                <th style={{ textAlign: 'right' }}>Unit price</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.description}</td>
                  <td style={{ textAlign: 'center' }}>{item.quantity}</td>
                  <td style={{ textAlign: 'right' }}>{formatCurrency(item.unitPrice, currency)}</td>
                  <td style={{ textAlign: 'right' }}>
                    {formatCurrency(item.quantity * item.unitPrice, currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {invoice.notes && (
          <>
            <div className="divider" />
            <div>
              <div className="field-label">Notes</div>
              <p className="cell-muted" style={{ marginTop: 6 }}>
                {invoice.notes}
              </p>
            </div>
          </>
        )}
      </div>
    </Card>

    <Card title="Summary">
      <div className="summary-list">
        <div className="summary-row">
          <span>Line items</span>
          <span>{invoice.items.length}</span>
        </div>
        <div className="summary-row">
          <span>Status</span>
          <InvoiceStatusBadge status={invoice.status} />
        </div>
        <div className="summary-row total">
          <span>Total due</span>
          <span>{formatCurrency(invoice.total, currency)}</span>
        </div>
      </div>
    </Card>
  </div>
);

export default InvoiceSummary;
