import { FormEvent, useEffect, useState } from 'react';
import FormError from '@/components/shared/FormError';
import Button from '@/components/ui/Button';
import DatePicker from '@/components/ui/DatePicker';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { INVOICE_STATUSES } from '@/lib/constants';
import { formatCurrency } from '@/lib/formatters';
import type { Invoice, InvoiceStatus } from '@/types';
import type { InvoiceInput, InvoiceItemInput } from '../invoicesTypes';

export interface InvoiceFormProps {
  initial?: Invoice | null;
  currency?: string;
  isSubmitting?: boolean;
  error?: string | null;
  submitLabel?: string;
  onSubmit: (input: InvoiceInput) => Promise<void> | void;
  onCancel?: () => void;
}

const today = (): string => new Date().toISOString().slice(0, 10);

const inDays = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const emptyItem = (): InvoiceItemInput => ({ description: '', quantity: 1, unitPrice: 0 });

export const InvoiceForm = ({
  initial,
  currency = 'USD',
  isSubmitting = false,
  error,
  submitLabel = 'Save invoice',
  onSubmit,
  onCancel,
}: InvoiceFormProps) => {
  const [number, setNumber] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [status, setStatus] = useState<InvoiceStatus>('DRAFT');
  const [issueDate, setIssueDate] = useState(today());
  const [dueDate, setDueDate] = useState(inDays(14));
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<InvoiceItemInput[]>([emptyItem()]);

  useEffect(() => {
    if (!initial) return;
    setNumber(initial.number);
    setClientName(initial.clientName);
    setClientEmail(initial.clientEmail ?? '');
    setStatus(initial.status);
    setIssueDate(initial.issueDate.slice(0, 10));
    setDueDate(initial.dueDate.slice(0, 10));
    setNotes(initial.notes ?? '');
    setItems(
      initial.items.map((item) => ({
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
    );
  }, [initial]);

  const updateItem = (index: number, patch: Partial<InvoiceItemInput>) => {
    setItems((previous) =>
      previous.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)),
    );
  };

  const total = items.reduce(
    (sum, item) => sum + Number(item.quantity || 0) * Number(item.unitPrice || 0),
    0,
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: InvoiceInput = {
      ...(number.trim() ? { number: number.trim() } : {}),
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim() ? clientEmail.trim() : null,
      status,
      issueDate: new Date(`${issueDate}T12:00:00`).toISOString(),
      dueDate: new Date(`${dueDate}T12:00:00`).toISOString(),
      notes: notes.trim() ? notes.trim() : null,
      items: items
        .filter((item) => item.description.trim().length > 0)
        .map((item) => ({
          description: item.description.trim(),
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPrice),
        })),
    };

    await onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <FormError message={error} />

      <div className="form-grid">
        <Input
          label="Invoice number"
          placeholder="Auto-generated if left blank"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
        />
        <Select
          label="Status"
          value={status}
          onChange={(event) => setStatus(event.target.value as InvoiceStatus)}
          options={INVOICE_STATUSES}
        />
        <Input
          label="Client name"
          placeholder="Acme Corp"
          value={clientName}
          onChange={(event) => setClientName(event.target.value)}
          required
        />
        <Input
          label="Client email"
          type="email"
          placeholder="billing@acme.test"
          value={clientEmail}
          onChange={(event) => setClientEmail(event.target.value)}
        />
        <DatePicker
          label="Issue date"
          value={issueDate}
          onChange={(event) => setIssueDate(event.target.value)}
          required
        />
        <DatePicker
          label="Due date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          required
        />
        <div className="full">
          <label className="field-label" htmlFor="invoice-notes">
            Notes
          </label>
          <textarea
            id="invoice-notes"
            className="textarea"
            rows={3}
            placeholder="Payment terms, thank you note…"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            style={{ marginTop: 6 }}
          />
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h3 className="card-title">Line items</h3>
          <Button type="button" variant="secondary" size="sm" onClick={() => setItems((prev) => [...prev, emptyItem()])}>
            + Add item
          </Button>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Description</th>
                <th style={{ width: 100 }}>Qty</th>
                <th style={{ width: 150 }}>Unit price</th>
                <th style={{ width: 130, textAlign: 'right' }}>Amount</th>
                <th style={{ width: 48 }} />
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td>
                    <input
                      className="input"
                      placeholder="Item description"
                      value={item.description}
                      onChange={(event) => updateItem(index, { description: event.target.value })}
                      required
                    />
                  </td>
                  <td>
                    <input
                      className="input"
                      type="number"
                      min={1}
                      step={1}
                      value={item.quantity}
                      onChange={(event) => updateItem(index, { quantity: Number(event.target.value) })}
                      required
                    />
                  </td>
                  <td>
                    <input
                      className="input"
                      type="number"
                      min={0}
                      step="0.01"
                      value={item.unitPrice}
                      onChange={(event) => updateItem(index, { unitPrice: Number(event.target.value) })}
                      required
                    />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {formatCurrency(Number(item.quantity || 0) * Number(item.unitPrice || 0), currency)}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setItems((prev) => prev.filter((_, itemIndex) => itemIndex !== index))}
                      disabled={items.length === 1}
                      aria-label="Remove item"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="summary-list" style={{ marginTop: 16, maxWidth: 300, marginLeft: 'auto' }}>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatCurrency(total, currency)}</span>
          </div>
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default InvoiceForm;
