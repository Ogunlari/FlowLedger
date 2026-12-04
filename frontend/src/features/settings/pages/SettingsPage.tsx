import PageHeader from '@/components/layout/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Loader from '@/components/shared/Loader';
import { useGetSettingsQuery } from '@/features/settings/settingsApi';
import BusinessForm from '@/features/settings/components/BusinessForm';
import PreferencesForm from '@/features/settings/components/PreferencesForm';
import ProfileForm from '@/features/settings/components/ProfileForm';

export const SettingsPage = () => {
  const { data, isLoading, isError, refetch } = useGetSettingsQuery();

  if (isLoading) return <Loader fullScreen label="Loading settings…" />;

  if (isError || !data) {
    return (
      <>
        <PageHeader title="Settings" subtitle="Manage your account and preferences." />
        <EmptyState
          title="Unable to load settings"
          description="Something went wrong while fetching your settings."
          action={<Button onClick={() => refetch()}>Retry</Button>}
        />
      </>
    );
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account, business and preferences." />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Card title="Profile" subtitle="Your personal account information.">
          <ProfileForm profile={data.profile} />
        </Card>

        <Card title="Business" subtitle="Details shown on your invoices.">
          <BusinessForm business={data.business} />
        </Card>

        <Card title="Preferences" subtitle="Currency and regional settings.">
          <PreferencesForm preferences={data.preferences} />
        </Card>
      </div>
    </>
  );
};

export default SettingsPage;
