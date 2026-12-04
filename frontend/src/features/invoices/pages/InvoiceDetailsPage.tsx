import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '@/components/layout/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Dropdown from '@/components/ui/Dropdown';
import Modal from '@/components/ui/Modal';
import Loader from '@/components/shared/Loader';
import { getErrorMessage, FormError } from '@/components/shared/FormError';
import {
  useDeleteInvoiceMutation,
  useGetInvoiceQuery,
  useUpdateInvoiceMutation,
} from '@/features/invoices/invoicesApi';
import InvoiceForm from '@/features/invoices/components/InvoiceForm';
import InvoiceSummary from '@/features/invoices/components/InvoiceSummary';
import { useAuth } from '@/hooks/useAuth';
import { INVOICE_STATUSES } from '@/lib/constants';
import { formatDate } from '@/lib/formatters';
import { routePaths } from '@/routes/routePaths';
import type { InvoiceInput } from '@/features/invoices/invoicesTypes';
import type { InvoiceStatus } from '@/types';

export const InvoiceDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const currency = user?.currency ?? 'USD';

  const { data, isLoading, isError, refetch } = useGetInvoiceQuery(id ?? '', { skip: !id });
  const [updateInvoice, { isLoading: isUpdating }] = useUpdateInvoiceMutation();
  const [deleteInvoice, { isLoading: isDeleting }] = useDeleteInvoiceMutation();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!id) {
    return <EmptyState title="Invoice not found" description="The requested invoice does not exist." />;
  }

  if (isLoading) return <Loader fullScreen label="Loading invoice…" />;

  if (isError || !data) {
    return (
      <>
        <Link to={routePaths.invoices} className="back-link">
          ← Back to invoices
        </Link>
        <EmptyState
          title="Unable to load invoice"
          description="The invoice may have been deleted."
          action={<Button onClick={() => refetch()}>Retry</Button>}
        />
      </>
    );
  }

  const handleStatusChange = async (status: InvoiceStatus) => {
    setError(null);
    try {
      await updateInvoice({ id: data.id, data: { status } }).unwrap();
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to update the invoice status.'));
    }
  };

  const handleEdit = async (input: InvoiceInput) => {
    setError(null);
    try {
      await updateInvoice({ id: data.id, data: input }).unwrap();
      setEditOpen(false);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to save the invoice.'));
    }
  };

  const handleDelete = async () => {
    try {
      await deleteInvoice(data.id).unwrap();
      navigate(routePaths.invoices, { replace: true });
    } finally {
      setDeleteOpen(false);
    }
  };

  const statusItems = INVOICE_STATUSES.filter((option) => option.value !== data.status).map(
    (option) => ({
      label: `Mark as ${option.label.toLowerCase()}`,
      onClick: () => handleStatusChange(option.value),
    }),
  );

  return (
    <>
      <Link to={routePaths.invoices} className="back-link">
        ← Back to invoices
      </Link>

      <PageHeader
        title={`Invoice ${data.number}`}
        subtitle={`Issued ${formatDate(data.issueDate)} · Due ${formatDate(data.dueDate)}`}
        actions={
          <>
            <Dropdown trigger={<span className="btn btn-secondary">Change status</span>} items={statusItems} />
            <Button variant="secondary" onClick={() => setEditOpen(true)}>
              Edit
            </Button>
            <Button variant="danger" onClick={() => setDeleteOpen(true)}>
              Delete
            </Button>
          </>
        }
      />

      <FormError message={error} />

      <InvoiceSummary invoice={data} currency={currency} />

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit invoice" size="lg">
        <InvoiceForm
          initial={data}
          currency={currency}
          error={error}
          isSubmitting={isUpdating}
          submitLabel="Save changes"
          onSubmit={handleEdit}
          onCancel={() => setEditOpen(false)}
        />
      </Modal>

      <ConfirmDialog
        open={deleteOpen}
        title="Delete invoice"
        message={`Are you sure you want to delete invoice ${data.number}? This action cannot be undone.`}
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
};

export default InvoiceDetailsPage;
