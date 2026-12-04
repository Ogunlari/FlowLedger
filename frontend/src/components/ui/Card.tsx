import { ReactNode } from 'react';

export interface CardProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
  padded?: boolean;
}

export const Card = ({
  children,
  title,
  subtitle,
  actions,
  className = '',
  padded = true,
}: CardProps) => (
  <div className={`card ${className}`.trim()}>
    {(title || actions) && (
      <div className="card-header">
        <div>
          {title && <h3 className="card-title">{title}</h3>}
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
        {actions && <div className="card-actions">{actions}</div>}
      </div>
    )}
    {padded ? <div className="card-body">{children}</div> : children}
  </div>
);

export default Card;
