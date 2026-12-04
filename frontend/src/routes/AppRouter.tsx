import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ProtectedRoute from '@/components/shared/ProtectedRoute';
import LoginForm from '@/features/auth/components/LoginForm';
import RegisterForm from '@/features/auth/components/RegisterForm';
import DashboardPage from '@/features/dashboard/pages/DashboardPage';
import CreateInvoicePage from '@/features/invoices/pages/CreateInvoicePage';
import InvoiceDetailsPage from '@/features/invoices/pages/InvoiceDetailsPage';
import InvoicesPage from '@/features/invoices/pages/InvoicesPage';
import ReportsPage from '@/features/reports/pages/ReportsPage';
import SettingsPage from '@/features/settings/pages/SettingsPage';
import TransactionDetailsPage from '@/features/transactions/pages/TransactionDetailsPage';
import TransactionsPage from '@/features/transactions/pages/TransactionsPage';
import { routePaths } from './routePaths';

export const AppRouter = () => (
  <Routes>
    <Route path={routePaths.login} element={<LoginForm />} />
    <Route path={routePaths.register} element={<RegisterForm />} />

    <Route element={<ProtectedRoute />}>
      <Route element={<DashboardLayout />}>
        <Route path={routePaths.dashboard} element={<DashboardPage />} />
        <Route path={routePaths.transactions} element={<TransactionsPage />} />
        <Route path={routePaths.transactionDetails()} element={<TransactionDetailsPage />} />
        <Route path={routePaths.invoices} element={<InvoicesPage />} />
        <Route path={routePaths.createInvoice} element={<CreateInvoicePage />} />
        <Route path={routePaths.invoiceDetails()} element={<InvoiceDetailsPage />} />
        <Route path={routePaths.reports} element={<ReportsPage />} />
        <Route path={routePaths.settings} element={<SettingsPage />} />
      </Route>
    </Route>

    <Route path="*" element={<Navigate to={routePaths.dashboard} replace />} />
  </Routes>
);

export default AppRouter;
