/** Visual badge/tag component — updated to flat new palette */
export default function Badge({ children, color = 'default' }) {
  const colors = {
    terracotta: 'badge bg-brand-50  border border-brand-200 text-brand-700',
    blue:       'badge bg-blue-50   border border-blue-200  text-blue-700',
    sage:       'badge bg-green-50  border border-green-200 text-green-700',
    default:    'badge bg-warm-100  border border-ink-200   text-ink-600',
    red:        'badge bg-red-50    border border-red-200   text-red-700',
    // Legacy aliases kept for admin table
    amber:      'badge bg-brand-50  border border-brand-200 text-brand-700',
    green:      'badge bg-green-50  border border-green-200 text-green-700',
    stone:      'badge bg-warm-100  border border-ink-200   text-ink-600',
  };
  return <span className={colors[color] ?? colors.default}>{children}</span>;
}
