import { CSSProperties } from 'react';

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
  className?: string;
  count?: number;
}

export const Skeleton = ({
  width = '100%',
  height = 16,
  circle = false,
  className = '',
  count = 1,
}: SkeletonProps) => {
  const style: CSSProperties = {
    width,
    height,
    borderRadius: circle ? '50%' : undefined,
    display: 'block',
  };

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={index}
          className={`skeleton ${className}`.trim()}
          style={{ ...style, marginBottom: count > 1 ? 10 : undefined }}
        />
      ))}
    </>
  );
};

export default Skeleton;
