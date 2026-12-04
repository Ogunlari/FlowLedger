import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import PageHeader from '@/components/layout/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Pagination from '@/components/ui/Pagination';
import Skeleton from '@/components/ui/Skeleton';
import { useListCategoriesQuery } from '@/features/categories/categoriesApi';
import {
  useDeleteTransactionMutation,
  useListTransactionsQuery,
} from '@/features/transactions/transactionsApi';
import TransactionFilters from '@/features/transactions/components/TransactionFilters';
import TransactionForm from '@/features/transactions/components/TransactionForm';
import TransactionTable from '@/features/transactions/components/TransactionTable';
import { setPage } from '@/features/transactions/transactionsSlice';
import { useAuth } from '@/hooks/useAuth';
import { useDebounce } from '@/hooks/useDebounce';
import { routePaths } from '@/routes/routePaths';
import type { Transaction } from '@/types';

export const TransactionsPage = () => {
  const filters = useAppSelector((state) => state.transactions.filters);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const currency = user?.currency ?? 'USD';

  const debouncedSearch = useDebounce(filters.search, 400);
  const { data, isLoading } = useListTransactionsQuery({ ...filters, search: debouncedSearch });
  const { data: categories = [] } = useListCategoriesQuery(undefined);
  const [deleteTransaction, { isLoading: isDeleting }] = useDeleteTransactionMutation();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);

  const items = data?.items ?? [];
  const meta = data?.meta;

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (transaction: Transaction) => {
    setEditing(transaction);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteTransaction(deleteTarget.id).unwrap();
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Transactions"
        subtitle="Track every inflow and outflow in one place."
        actions={<Button onClick={openCreate}>New transaction</Button>}
      />

      <Card padded={false}>
        <TransactionFilters categories={categories} />

        {isLoading ? (
          <div style={{ padding: 20 }}>
            <Skeleton count={6} height={40} />
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            title="No transactions found"
            description="Try adjusting your filters or add a new transaction."
            action={<Button onClick={openCreate}>Add transaction</Button>}
          />
        ) : (
          <TransactionTable
            transactions={items}
            currency={currency}
            onView={(transaction) => navigate(routePaths.transactionDetails(transaction.id))}
            onEdit={openEdit}
            onDelete={setDeleteTarget}
          />
        )}

        {meta && (
          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            onPageChange={(page) => dispatch(setPage(page))}
          />
        )}
      </Card>

      <TransactionForm open={formOpen} onClose={closeForm} transaction={editing} />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete transaction"
        message={`Are you sure you want to delete "${deleteTarget?.description ?? ''}"? This action cannot be undone.`}
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
};

export default TransactionsPage;
