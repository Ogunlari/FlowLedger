import Button from '@/components/ui/Button';
import DatePicker from '@/components/ui/DatePicker';
import type { ReportRange } from '../reportsTypes';

export interface ReportFiltersProps {
  value: ReportRange;
  onChange: (range: ReportRange) => void;
}

const isoDate = (date: Date): string => date.toISOString().slice(0, 10);

const monthStart = (): string => {
  const now = new Date();
  return isoDate(new Date(now.getFullYear(), now.getMonth(), 1));
};

const monthsAgoStart = (months: number): string => {
  const now = new Date();
  return isoDate(new Date(now.getFullYear(), now.getMonth() - months, 1));
};

const yearStart = (): string => isoDate(new Date(new Date().getFullYear(), 0, 1));

export const ReportFilters = ({ value, onChange }: ReportFiltersProps) => {
  const today = isoDate(new Date());

  const applyPreset = (preset: 'month' | 'quarter' | 'year' | 'all') => {
    if (preset === 'month') onChange({ startDate: monthStart(), endDate: today });
    else if (preset === 'quarter') onChange({ startDate: monthsAgoStart(2), endDate: today });
    else if (preset === 'year') onChange({ startDate: yearStart(), endDate: today });
    else onChange({ startDate: '', endDate: '' });
  };

  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
      <DatePicker
        label="From"
        value={value.startDate ?? ''}
        onChange={(event) => onChange({ ...value, startDate: event.target.value })}
      />
      <DatePicker
        label="To"
        value={value.endDate ?? ''}
        onChange={(event) => onChange({ ...value, endDate: event.target.value })}
      />
      <div className="tag-row" style={{ marginBottom: 1 }}>
        <Button type="button" size="sm" variant="secondary" onClick={() => applyPreset('month')}>
          This month
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={() => applyPreset('quarter')}>
          Last 3 months
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={() => applyPreset('year')}>
          This year
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => applyPreset('all')}>
          All time
        </Button>
      </div>
    </div>
  );
};

export default ReportFilters;
