import { FormEvent, useState } from 'react';
import FormError, { getErrorMessage } from '@/components/shared/FormError';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useUpdateBusinessMutation } from '@/features/settings/settingsApi';
import type { SettingsData } from '../settingsTypes';

export interface BusinessFormProps {
  business: SettingsData['business'];
}

export const BusinessForm = ({ business }: BusinessFormProps) => {
  const [businessName, setBusinessName] = useState(business.businessName ?? '');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [updateBusiness, { isLoading }] = useUpdateBusinessMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      await updateBusiness({ businessName: businessName.trim() || null }).unwrap();
      setSuccess(true);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to update business details.'));
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <FormError message={error} />
      {success && <div className="alert-success">Business information updated.</div>}

      <Input
        label="Business name"
        placeholder="Your company or studio name"
        value={businessName}
        onChange={(event) => setBusinessName(event.target.value)}
        maxLength={120}
      />

      <div className="form-actions">
        <Button type="submit" isLoading={isLoading}>
          Save business
        </Button>
      </div>
    </form>
  );
};

export default BusinessForm;
