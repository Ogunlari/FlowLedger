import Badge from '@/components/ui/Badge';
import { INVOICE_STATUS_LABELS, INVOICE_STATUS_VARIANTS } from '@/lib/constants';
import type { InvoiceStatus } from '@/types';

export interface InvoiceStatusBadgeProps {
  status: InvoiceStatus;
}

export const InvoiceStatusBadge = ({ status }: InvoiceStatusBadgeProps) => (
  <Badge variant={INVOICE_STATUS_VARIANTS[status]}>{INVOICE_STATUS_LABELS[status]}</Badge>
);

export default InvoiceStatusBadge;
