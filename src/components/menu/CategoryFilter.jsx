import { MENU_CATEGORIES } from '../../lib/constants';

export default function CategoryFilter({ selected, onChange }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
      {MENU_CATEGORIES.map((cat) => {
        const isActive = selected === cat;
        return (
          <button
            key={cat}
            id={`filter-${cat.toLowerCase()}`}
            onClick={() => onChange(cat)}
            className={`flex-shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold
                        transition-all duration-150
                        ${isActive
                          ? 'bg-brand-600 border border-brand-700 text-white'
                          : 'bg-white border border-ink-200 text-ink-600 hover:border-brand-300 hover:text-brand-600'
                        }`}
            aria-pressed={isActive}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
