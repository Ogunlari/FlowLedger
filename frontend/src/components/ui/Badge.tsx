import { ReactNode } from 'react';

export type BadgeVariant = 'neutral' | 'success' | 'danger' | 'warning' | 'info' | 'purple';

export interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

export const Badge = ({ variant = 'neutral', children, className = '' }: BadgeProps) => (
  <span className={`badge badge-${variant} ${className}`.trim()}>{children}</span>
);

export default Badge;
