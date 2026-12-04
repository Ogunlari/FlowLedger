import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '@/components/layout/PageHeader';
import { getErrorMessage } from '@/components/shared/FormError';
import Card from '@/components/ui/Card';
import { useCreateInvoiceMutation } from '@/features/invoices/invoicesApi';
import InvoiceForm from '@/features/invoices/components/InvoiceForm';
import { useAuth } from '@/hooks/useAuth';
import { routePaths } from '@/routes/routePaths';
import type { InvoiceInput } from '@/features/invoices/invoicesTypes';

export const CreateInvoicePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const currency = user?.currency ?? 'USD';

  const [createInvoice, { isLoading }] = useCreateInvoiceMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (input: InvoiceInput) => {
    setError(null);
    try {
      const invoice = await createInvoice(input).unwrap();
      navigate(routePaths.invoiceDetails(invoice.id));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to create the invoice.'));
    }
  };

  return (
    <>
      <Link to={routePaths.invoices} className="back-link">
        ← Back to invoices
      </Link>
      <PageHeader title="Create invoice" subtitle="Fill in the details below to bill your client." />
      <Card>
        <InvoiceForm
          currency={currency}
          error={error}
          isSubmitting={isLoading}
          submitLabel="Create invoice"
          onSubmit={handleSubmit}
          onCancel={() => navigate(routePaths.invoices)}
        />
      </Card>
    </>
  );
};

export default CreateInvoicePage;
