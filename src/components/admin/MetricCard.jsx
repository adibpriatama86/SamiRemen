/** Admin dashboard metric card — flat design */
export default function MetricCard({ icon: Icon, label, value, color = 'brand', trend }) {
  const colors = {
    brand:  { wrap: 'bg-brand-50 border-brand-100', icon: 'text-brand-600',  val: 'text-brand-700'  },
    green:  { wrap: 'bg-green-50 border-green-100', icon: 'text-green-600',  val: 'text-green-700'  },
    blue:   { wrap: 'bg-blue-50  border-blue-100',  icon: 'text-blue-600',   val: 'text-blue-700'   },
    ink:    { wrap: 'bg-warm-50  border-ink-200',   icon: 'text-ink-500',    val: 'text-ink-900'    },
  };
  const c = colors[color] ?? colors.ink;

  return (
    <div className="card-stat p-5 flex items-start gap-4">
      <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border ${c.wrap}`}>
        <Icon size={22} className={c.icon} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-ink-400 uppercase tracking-wide">{label}</p>
        <p className={`text-xl font-extrabold mt-0.5 ${c.val} truncate`}>{value}</p>
        {trend && <p className="text-xs text-ink-400 mt-1">{trend}</p>}
      </div>
    </div>
  );
}
