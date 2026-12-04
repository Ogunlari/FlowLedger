import { FormEvent, useEffect, useState } from 'react';
import FormError, { getErrorMessage } from '@/components/shared/FormError';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Select from '@/components/ui/Select';
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from '@/features/categories/categoriesApi';
import { DEFAULT_CATEGORY_COLORS, TRANSACTION_TYPES } from '@/lib/constants';
import type { Category, TransactionType } from '@/types';

export interface CategoryFormProps {
  open: boolean;
  onClose: () => void;
  category?: Category | null;
  defaultType?: TransactionType;
  onSaved?: (category: Category) => void;
}

export const CategoryForm = ({
  open,
  onClose,
  category,
  defaultType = 'EXPENSE',
  onSaved,
}: CategoryFormProps) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<TransactionType>(defaultType);
  const [color, setColor] = useState(DEFAULT_CATEGORY_COLORS[0]);
  const [error, setError] = useState<string | null>(null);

  const [createCategory, { isLoading: isCreating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] = useUpdateCategoryMutation();
  const isLoading = isCreating || isUpdating;

  useEffect(() => {
    if (!open) return;
    setName(category?.name ?? '');
    setType(category?.type ?? defaultType);
    setColor(category?.color ?? DEFAULT_CATEGORY_COLORS[0]);
    setError(null);
  }, [open, category, defaultType]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    try {
      const payload = { name: name.trim(), type, color };
      const saved = category
        ? await updateCategory({ id: category.id, data: payload }).unwrap()
        : await createCategory(payload).unwrap();

      onSaved?.(saved);
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to save the category.'));
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={category ? 'Edit category' : 'New category'} size="sm">
      <FormError message={error} />
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Input
          label="Name"
          placeholder="e.g. Marketing"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          maxLength={60}
        />
        <Select
          label="Type"
          value={type}
          onChange={(event) => setType(event.target.value as TransactionType)}
        >
          {TRANSACTION_TYPES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>

        <div className="field">
          <span className="field-label">Color</span>
          <div className="tag-row">
            {DEFAULT_CATEGORY_COLORS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setColor(option)}
                aria-label={`Select color ${option}`}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: option,
                  border: color === option ? '3px solid #0f172a' : '2px solid transparent',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>

        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isLoading}>
            {category ? 'Save changes' : 'Create category'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CategoryForm;
