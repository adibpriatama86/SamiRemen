import { useState } from 'react';
import { ShoppingCart, ImageOff } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../ui/Badge';
import MenuDetailModal from './MenuDetailModal';

const CATEGORY_COLORS = {
  Makanan: 'terracotta',
  Minuman: 'blue',
  Snack:   'sage',
};

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
  }).format(amount);
}

export default function MenuCard({ menu }) {
  const { addItem }    = useCart();
  const { addToast }   = useToast();
  const [detailOpen, setDetailOpen] = useState(false);

  // Silent add — no drawer open, just toast
  const handleAdd = (e) => {
    e.stopPropagation(); // don't bubble up to the card click → modal
    addItem({
      id:        menu.id,
      name:      menu.name,
      price:     menu.price,
      image_url: menu.image_url,
    });
    addToast(`${menu.name} ditambahkan ke keranjang`);
  };

  return (
    <>
      {/* ── Card — clicking opens detail modal ── */}
      <article
        className="card group flex flex-col cursor-pointer"
        onClick={() => setDetailOpen(true)}
        role="button"
        tabIndex={0}
        aria-label={`Lihat detail ${menu.name}`}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setDetailOpen(true); }}
      >
        {/* ── Image ── */}
        <div className="relative h-44 w-full overflow-hidden bg-warm-100">
          {menu.image_url ? (
            <img
              src={menu.image_url}
              alt={menu.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ImageOff size={32} className="text-warm-300" />
            </div>
          )}

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <Badge color={CATEGORY_COLORS[menu.category] ?? 'default'}>{menu.category}</Badge>
          </div>

          {/* Unavailable overlay */}
          {!menu.is_available && (
            <div className="absolute inset-0 flex items-center justify-center bg-ink-900/60">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-ink-700">
                Habis
              </span>
            </div>
          )}
        </div>

        {/* ── Body ── */}
        <div className="flex flex-1 flex-col p-4 gap-3">
          <div>
            <h3 className="font-bold text-ink-900 leading-snug line-clamp-1 text-[0.9rem]">
              {menu.name}
            </h3>
            {menu.description && (
              <p className="mt-0.5 text-xs text-ink-400 line-clamp-2 leading-relaxed">
                {menu.description}
              </p>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between gap-2">
            <p className="min-w-0 flex-1 truncate text-[0.95rem] font-extrabold text-brand-600">
              {formatRupiah(menu.price)}
            </p>

            {/* ── Add to Cart button — stopPropagation keeps modal from opening ── */}
            <button
              id={`add-to-cart-${menu.id}`}
              onClick={handleAdd}
              disabled={!menu.is_available}
              aria-label={`Tambah ${menu.name} ke keranjang`}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl
                         border border-brand-700 bg-brand-600
                         p-2 sm:px-3 sm:py-2
                         text-xs font-semibold text-white
                         transition-all duration-150 hover:bg-brand-700 active:scale-[0.96]
                         disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:block">Tambah</span>
            </button>
          </div>
        </div>
      </article>

      {/* ── Detail Modal ── */}
      {detailOpen && (
        <MenuDetailModal
          menu={menu}
          onClose={() => setDetailOpen(false)}
        />
      )}
    </>
  );
}
