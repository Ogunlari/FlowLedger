import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '@/components/layout/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Loader from '@/components/shared/Loader';
import {
  useDeleteTransactionMutation,
  useGetTransactionQuery,
} from '@/features/transactions/transactionsApi';
import TransactionDetails from '@/features/transactions/components/TransactionDetails';
import TransactionForm from '@/features/transactions/components/TransactionForm';
import { useAuth } from '@/hooks/useAuth';
import { formatDate } from '@/lib/formatters';
import { routePaths } from '@/routes/routePaths';

export const TransactionDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const currency = user?.currency ?? 'USD';

  const { data, isLoading, isError, refetch } = useGetTransactionQuery(id ?? '', {
    skip: !id,
  });
  const [deleteTransaction, { isLoading: isDeleting }] = useDeleteTransactionMutation();

  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (!id) {
    return (
      <EmptyState title="Transaction not found" description="The requested transaction does not exist." />
    );
  }

  if (isLoading) return <Loader fullScreen label="Loading transaction…" />;

  if (isError || !data) {
    return (
      <>
        <Link to={routePaths.transactions} className="back-link">
          ← Back to transactions
        </Link>
        <EmptyState
          title="Unable to load transaction"
          description="The transaction may have been deleted."
          action={<Button onClick={() => refetch()}>Retry</Button>}
        />
      </>
    );
  }

  const handleDelete = async () => {
    try {
      await deleteTransaction(data.id).unwrap();
      navigate(routePaths.transactions, { replace: true });
    } finally {
      setDeleteOpen(false);
    }
  };

  return (
    <>
      <Link to={routePaths.transactions} className="back-link">
        ← Back to transactions
      </Link>

      <PageHeader
        title={data.description}
        subtitle={formatDate(data.date)}
        actions={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(true)}>
              Edit
            </Button>
            <Button variant="danger" onClick={() => setDeleteOpen(true)}>
              Delete
            </Button>
          </>
        }
      />

      <TransactionDetails transaction={data} currency={currency} />

      <TransactionForm open={formOpen} onClose={() => setFormOpen(false)} transaction={data} />

      <ConfirmDialog
        open={deleteOpen}
        title="Delete transaction"
        message="Are you sure you want to delete this transaction? This action cannot be undone."
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
};

export default TransactionDetailsPage;
