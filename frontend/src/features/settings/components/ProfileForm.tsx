import { FormEvent, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import FormError, { getErrorMessage } from '@/components/shared/FormError';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { setUser } from '@/features/auth/authSlice';
import { useUpdateProfileMutation } from '@/features/settings/settingsApi';
import type { SettingsData } from '../settingsTypes';

export interface ProfileFormProps {
  profile: SettingsData['profile'];
}

export const ProfileForm = ({ profile }: ProfileFormProps) => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.auth.user);

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      const result = await updateProfile({ name: name.trim(), email: email.trim() }).unwrap();
      if (currentUser) {
        dispatch(setUser({ ...currentUser, name: result.name, email: result.email }));
      }
      setSuccess(true);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to update your profile.'));
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <FormError message={error} />
      {success && <div className="alert-success">Profile updated successfully.</div>}

      <div className="form-grid">
        <Input label="Full name" value={name} onChange={(event) => setName(event.target.value)} required minLength={2} />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div className="form-actions">
        <Button type="submit" isLoading={isLoading}>
          Save profile
        </Button>
      </div>
    </form>
  );
};

export default ProfileForm;
