import { useAppDispatch, useAppSelector } from '@/app/hooks';
import DatePicker from '@/components/ui/DatePicker';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { resetFilters, setFilters } from '@/features/transactions/transactionsSlice';
import { TRANSACTION_TYPES } from '@/lib/constants';
import type { Category, TransactionType } from '@/types';

export interface TransactionFiltersProps {
  categories: Category[];
}

export const TransactionFilters = ({ categories }: TransactionFiltersProps) => {
  const filters = useAppSelector((state) => state.transactions.filters);
  const dispatch = useAppDispatch();

  const visibleCategories =
    filters.type === ''
      ? categories
      : categories.filter((category) => category.type === filters.type);

  return (
    <div className="filters">
      <div className="field grow">
        <Input
          label="Search"
          placeholder="Search descriptions…"
          value={filters.search}
          onChange={(event) => dispatch(setFilters({ search: event.target.value }))}
        />
      </div>

      <Select
        label="Type"
        value={filters.type}
        onChange={(event) =>
          dispatch(setFilters({ type: event.target.value as TransactionType | '', categoryId: '' }))
        }
        placeholder="All types"
        options={TRANSACTION_TYPES}
      />

      <Select
        label="Category"
        value={filters.categoryId}
        onChange={(event) => dispatch(setFilters({ categoryId: event.target.value }))}
        placeholder="All categories"
        options={visibleCategories.map((category) => ({
          value: category.id,
          label: category.name,
        }))}
      />

      <DatePicker
        label="From"
        value={filters.startDate}
        onChange={(event) => dispatch(setFilters({ startDate: event.target.value }))}
      />

      <DatePicker
        label="To"
        value={filters.endDate}
        onChange={(event) => dispatch(setFilters({ endDate: event.target.value }))}
      />

      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => dispatch(resetFilters())}
        style={{ marginBottom: 1 }}
      >
        Reset
      </button>
    </div>
  );
};

export default TransactionFilters;
