import { clsx } from 'clsx';

/**
 * Reusable Button component.
 * variant: 'primary' | 'secondary' | 'ghost' | 'danger'
 * size: 'sm' | 'md' | 'lg'
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const base = {
    primary:   'btn-primary',
    secondary: 'btn-secondary',
    ghost:     'btn-ghost',
    danger:    'btn-danger',
  }[variant];

  const sizes = {
    sm: 'text-xs px-3 py-1.5 rounded-lg',
    md: '',
    lg: 'text-base px-6 py-3',
  }[size];

  return (
    <button className={clsx(base, sizes, className)} {...props}>
      {children}
    </button>
  );
}
