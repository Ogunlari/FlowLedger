import ErrorBoundary from '@/components/shared/ErrorBoundary';
import AppRouter from '@/routes/AppRouter';

const App = () => (
  <ErrorBoundary>
    <AppRouter />
  </ErrorBoundary>
);

export default App;
