import { FormEvent, useState } from 'react';
import FormError, { getErrorMessage } from '@/components/shared/FormError';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useUpdatePreferencesMutation } from '@/features/settings/settingsApi';
import { CURRENCIES } from '@/lib/constants';
import type { SettingsData } from '../settingsTypes';

export interface PreferencesFormProps {
  preferences: SettingsData['preferences'];
}

export const PreferencesForm = ({ preferences }: PreferencesFormProps) => {
  const [currency, setCurrency] = useState(preferences.currency);
  const [timezone, setTimezone] = useState(preferences.timezone);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [updatePreferences, { isLoading }] = useUpdatePreferencesMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      await updatePreferences({ currency, timezone: timezone.trim() }).unwrap();
      setSuccess(true);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to update preferences.'));
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <FormError message={error} />
      {success && <div className="alert-success">Preferences updated.</div>}

      <div className="form-grid">
        <Select
          label="Currency"
          value={currency}
          onChange={(event) => setCurrency(event.target.value)}
          options={CURRENCIES.map((code) => ({ value: code, label: code }))}
        />
        <Input
          label="Timezone"
          placeholder="Africa/Lagos"
          value={timezone}
          onChange={(event) => setTimezone(event.target.value)}
          required
        />
      </div>

      <div className="form-actions">
        <Button type="submit" isLoading={isLoading}>
          Save preferences
        </Button>
      </div>
    </form>
  );
};

export default PreferencesForm;
