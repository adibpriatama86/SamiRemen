/** Full-page or inline empty state */
export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      {Icon && (
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-warm-100 border border-ink-200">
          <Icon size={36} className="text-warm-300" />
        </div>
      )}
      <h3 className="text-base font-bold text-ink-800">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-ink-400 max-w-xs leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
