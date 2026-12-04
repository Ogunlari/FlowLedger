import { FormEvent, useEffect, useState } from 'react';
import FormError, { getErrorMessage } from '@/components/shared/FormError';
import Button from '@/components/ui/Button';
import DatePicker from '@/components/ui/DatePicker';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Select from '@/components/ui/Select';
import CategoryForm from '@/features/categories/components/CategoryForm';
import { useListCategoriesQuery } from '@/features/categories/categoriesApi';
import {
  useCreateTransactionMutation,
  useUpdateTransactionMutation,
} from '@/features/transactions/transactionsApi';
import { TRANSACTION_TYPES } from '@/lib/constants';
import { toInputDate } from '@/lib/formatters';
import type { Transaction, TransactionType } from '@/types';

export interface TransactionFormProps {
  open: boolean;
  onClose: () => void;
  transaction?: Transaction | null;
}

const today = (): string => new Date().toISOString().slice(0, 10);

export const TransactionForm = ({ open, onClose, transaction }: TransactionFormProps) => {
  const [type, setType] = useState<TransactionType>('EXPENSE');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(today());
  const [categoryId, setCategoryId] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);

  const { data: categories = [] } = useListCategoriesQuery(type);
  const [createTransaction, { isLoading: isCreating }] = useCreateTransactionMutation();
  const [updateTransaction, { isLoading: isUpdating }] = useUpdateTransactionMutation();
  const isLoading = isCreating || isUpdating;

  useEffect(() => {
    if (!open) return;
    setType(transaction?.type ?? 'EXPENSE');
    setAmount(transaction ? String(transaction.amount) : '');
    setDescription(transaction?.description ?? '');
    setDate(transaction ? toInputDate(transaction.date) : today());
    setCategoryId(transaction?.categoryId ?? '');
    setError(null);
  }, [open, transaction]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter an amount greater than zero.');
      return;
    }

    const payload = {
      type,
      amount: parsedAmount,
      description: description.trim(),
      date: new Date(`${date}T12:00:00`).toISOString(),
      categoryId: categoryId || null,
    };

    try {
      if (transaction) {
        await updateTransaction({ id: transaction.id, data: payload }).unwrap();
      } else {
        await createTransaction(payload).unwrap();
      }
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to save the transaction.'));
    }
  };

  return (
    <>
      <Modal open={open} onClose={onClose} title={transaction ? 'Edit transaction' : 'New transaction'}>
        <FormError message={error} />
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="form-grid">
            <Select
              label="Type"
              value={type}
              onChange={(event) => {
                setType(event.target.value as TransactionType);
                setCategoryId('');
              }}
            >
              {TRANSACTION_TYPES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>

            <Input
              label="Amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />

            <div className="full">
              <Input
                label="Description"
                placeholder="What was this for?"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
                maxLength={200}
              />
            </div>

            <DatePicker
              label="Date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />

            <div className="field">
              <Select
                label="Category"
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
                placeholder="Uncategorized"
                options={categories.map((category) => ({
                  value: category.id,
                  label: category.name,
                }))}
              />
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ alignSelf: 'flex-start', paddingLeft: 0 }}
                onClick={() => setCategoryModalOpen(true)}
              >
                + New category
              </button>
            </div>
          </div>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading}>
              {transaction ? 'Save changes' : 'Add transaction'}
            </Button>
          </div>
        </form>
      </Modal>

      <CategoryForm
        open={categoryModalOpen}
        onClose={() => setCategoryModalOpen(false)}
        defaultType={type}
        onSaved={(category) => setCategoryId(category.id)}
      />
    </>
  );
};

export default TransactionForm;
