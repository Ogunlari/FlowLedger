import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '@/components/layout/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import Loader from '@/components/shared/Loader';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useGetDashboardQuery } from '@/features/dashboard/dashboardApi';
import ExpenseChart from '@/features/dashboard/components/ExpenseChart';
import RecentTransactions from '@/features/dashboard/components/RecentTransactions';
import RevenueChart from '@/features/dashboard/components/RevenueChart';
import StatCard from '@/features/dashboard/components/StatCard';
import { useAuth } from '@/hooks/useAuth';
import { formatCurrency } from '@/lib/formatters';
import { routePaths } from '@/routes/routePaths';

export const DashboardPage = () => {
  const { data, isLoading, isError, refetch } = useGetDashboardQuery();
  const { user } = useAuth();
  const currency = user?.currency ?? 'USD';
  const navigate = useNavigate();

  if (isLoading) return <Loader fullScreen label="Loading your dashboard…" />;

  if (isError || !data) {
    return (
      <>
        <PageHeader title="Dashboard" subtitle="A snapshot of your finances." />
        <EmptyState
          title="Unable to load dashboard"
          description="We couldn't fetch your financial data. Please try again."
          action={<Button onClick={() => refetch()}>Retry</Button>}
        />
      </>
    );
  }

  const { summary, monthly, expenseByCategory, recentTransactions } = data;

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="A snapshot of your finances."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate(routePaths.reports)}>
              View reports
            </Button>
            <Button onClick={() => navigate(routePaths.createInvoice)}>New invoice</Button>
          </>
        }
      />

      <div className="stat-grid">
        <StatCard
          label="Total balance"
          icon="◈"
          value={formatCurrency(summary.balance, currency)}
          hint={`Across ${summary.transactionCount} transactions`}
          tone={summary.balance >= 0 ? 'positive' : 'negative'}
        />
        <StatCard
          label="Total income"
          icon="↑"
          value={formatCurrency(summary.totalIncome, currency)}
          hint={`${formatCurrency(summary.monthIncome, currency)} this month`}
          tone="positive"
        />
        <StatCard
          label="Total expenses"
          icon="↓"
          value={formatCurrency(summary.totalExpenses, currency)}
          hint={`${formatCurrency(summary.monthExpenses, currency)} this month`}
          tone="negative"
        />
        <StatCard
          label="Outstanding invoices"
          icon="▤"
          value={formatCurrency(summary.outstandingAmount, currency)}
          hint={`${summary.invoiceCount} invoices total`}
        />
      </div>

      <div className="charts-grid">
        <RevenueChart data={monthly} currency={currency} />
        <ExpenseChart data={expenseByCategory} currency={currency} />
      </div>

      <Card
        title="Recent transactions"
        actions={
          <Link to={routePaths.transactions} className="card-subtitle">
            View all →
          </Link>
        }
      >
        <RecentTransactions transactions={recentTransactions} currency={currency} />
      </Card>
    </>
  );
};

export default DashboardPage;
