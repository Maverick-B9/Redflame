import type { ButtonHTMLAttributes, ReactNode } from 'react';
import Icon from './Icon';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  fullWidth?: boolean;
  withArrow?: boolean;
  loading?: boolean;
  children: ReactNode;
}

export default function Button({
  variant = 'primary',
  fullWidth = false,
  withArrow = false,
  loading = false,
  className = '',
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`rf-btn rf-btn--${variant}${fullWidth ? ' rf-btn--full' : ''} ${className}`.trim()}
      disabled={disabled || loading}
      {...rest}
    >
      <span>{children}</span>
      {withArrow && <Icon name="arrow" size={14} />}
    </button>
  );
}
