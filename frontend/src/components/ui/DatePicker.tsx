import { InputHTMLAttributes } from 'react';
import Input from './Input';

export interface DatePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  hint?: string;
}

export const DatePicker = ({ label, error, hint, ...rest }: DatePickerProps) => (
  <Input type="date" label={label} error={error} hint={hint} {...rest} />
);

export default DatePicker;
