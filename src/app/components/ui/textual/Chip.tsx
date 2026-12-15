import React from "react";

type ChipProps = React.PropsWithChildren<{
  variant?: string;
  className?: string;
  id?: string;
  width?: string;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ComponentType;
}>;

const Chip = ({ variant, className, id, width, children, icon: Icon, size = 'md', ...restProps }: ChipProps) => {
  const color = variant === 'primary' ? 'var(--colored-text)' : variant === 'secondary' ? 'var(--color-title)' : variant === 'success' ? 'var(--success-color)' : variant === 'danger' ? 'var(--error-color)' : variant === 'warning' ? 'var(--warning-color)' : 'var(--color-title)';
  const background = variant === 'primary' ? 'var(--nav-bg-hover)' : variant === 'secondary' ? 'var(--secondary-color)' : variant === 'success' ? 'var(--success-bg)' : variant === 'danger' ? 'var(--error-bg)' : variant === 'warning' ? 'var(--warning-bg)' : 'var(--color-title)';

  return (
    <span
      {...restProps}
      style={{ lineHeight: 1, height: 'fit-content', gap: '5px', position: 'relative', display: 'flex', alignItems: 'center', width: width || 'fit-content', color, background, border: 'none', padding: '8px 10px', fontSize: size === 'sm' ? '16px' : size === 'lg' ? '20px' : '18px', borderRadius: '50px', margin: 0 }}
      className={className ? `chip ${className}` : 'chip'}
      id={id}
    >
      {Icon && <Icon />}
      {children}
    </span>
  );
};

export default Chip;