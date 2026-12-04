import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '@/components/layout/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Input from '@/components/ui/Input';
import Pagination from '@/components/ui/Pagination';
import Select from '@/components/ui/Select';
import Skeleton from '@/components/ui/Skeleton';
import { useDeleteInvoiceMutation, useListInvoicesQuery } from '@/features/invoices/invoicesApi';
import InvoiceTable from '@/features/invoices/components/InvoiceTable';
import { useAuth } from '@/hooks/useAuth';
import { useDebounce } from '@/hooks/useDebounce';
import { INVOICE_STATUSES, PAGE_SIZE } from '@/lib/constants';
import { routePaths } from '@/routes/routePaths';
import type { Invoice, InvoiceStatus } from '@/types';

export const InvoicesPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const currency = user?.currency ?? 'USD';

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<InvoiceStatus | ''>('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading } = useListInvoicesQuery({
    search: debouncedSearch,
    status,
    page,
    limit: PAGE_SIZE,
  });
  const [deleteInvoice, { isLoading: isDeleting }] = useDeleteInvoiceMutation();
  const [deleteTarget, setDeleteTarget] = useState<Invoice | null>(null);

  const invoices = data?.items ?? [];
  const meta = data?.meta;

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteInvoice(deleteTarget.id).unwrap();
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Invoices"
        subtitle="Create, track and manage your invoices."
        actions={<Button onClick={() => navigate(routePaths.createInvoice)}>New invoice</Button>}
      />

      <Card padded={false}>
        <div className="filters">
          <div className="field grow">
            <Input
              label="Search"
              placeholder="Search by number or client…"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </div>
          <Select
            label="Status"
            value={status}
            placeholder="All statuses"
            options={INVOICE_STATUSES}
            onChange={(event) => {
              setStatus(event.target.value as InvoiceStatus | '');
              setPage(1);
            }}
          />
        </div>

        {isLoading ? (
          <div style={{ padding: 20 }}>
            <Skeleton count={6} height={40} />
          </div>
        ) : invoices.length === 0 ? (
          <EmptyState
            title="No invoices found"
            description="Create your first invoice to start billing clients."
            action={<Button onClick={() => navigate(routePaths.createInvoice)}>Create invoice</Button>}
          />
        ) : (
          <InvoiceTable
            invoices={invoices}
            currency={currency}
            onView={(invoice) => navigate(routePaths.invoiceDetails(invoice.id))}
            onDelete={setDeleteTarget}
          />
        )}

        {meta && (
          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            onPageChange={setPage}
          />
        )}
      </Card>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete invoice"
        message={`Are you sure you want to delete invoice ${deleteTarget?.number ?? ''}? This action cannot be undone.`}
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
};

export default InvoicesPage;
