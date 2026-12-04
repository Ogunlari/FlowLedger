import { useState } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Loader from '@/components/shared/Loader';
import { useGetReportQuery } from '@/features/reports/reportsApi';
import ReportFilters from '@/features/reports/components/ReportFilters';
import ReportSummary from '@/features/reports/components/ReportSummary';
import type { ReportRange } from '@/features/reports/reportsTypes';
import { useAuth } from '@/hooks/useAuth';

export const ReportsPage = () => {
  const { user } = useAuth();
  const currency = user?.currency ?? 'USD';

  const [range, setRange] = useState<ReportRange>({ startDate: '', endDate: '' });
  const { data, isLoading, isError, refetch } = useGetReportQuery(range);

  return (
    <>
      <PageHeader
        title="Reports"
        subtitle="Understand your income, expenses and trends over time."
      />

      <Card title="Report range" className="section-gap">
        <ReportFilters value={range} onChange={setRange} />
      </Card>

      {isLoading ? (
        <Loader fullScreen label="Generating report…" />
      ) : isError || !data ? (
        <EmptyState
          title="Unable to generate report"
          description="Something went wrong while building your report."
          action={<Button onClick={() => refetch()}>Retry</Button>}
        />
      ) : (
        <ReportSummary data={data} currency={currency} />
      )}
    </>
  );
};

export default ReportsPage;
