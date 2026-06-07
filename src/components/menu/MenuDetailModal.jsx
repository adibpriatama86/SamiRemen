import { useEffect, useRef } from 'react';
import { X, ShoppingCart, ImageOff } from 'lucide-react';
import Badge from '../ui/Badge';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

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

/**
 * MenuDetailModal — opens when the user clicks anywhere on a MenuCard.
 * Shows the full image, untruncated description, category, price, and Add to Cart CTA.
 * Follows the flat/minimalist design: 1px borders, no heavy shadows.
 */
export default function MenuDetailModal({ menu, onClose }) {
  const { addItem }  = useCart();
  const { addToast } = useToast();
  const overlayRef   = useRef(null);

  // Escape key to close
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleAdd = () => {
    addItem({
      id:        menu.id,
      name:      menu.name,
      price:     menu.price,
      image_url: menu.image_url,
    });
    addToast(`${menu.name} ditambahkan ke keranjang`);
    onClose();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 animate-fade-in"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-[2px]" />

      {/* Panel — slides up from bottom on mobile, centered on desktop */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={menu.name}
        className="relative w-full sm:max-w-md bg-white
                   rounded-t-3xl sm:rounded-2xl
                   border border-ink-200
                   animate-slide-in-up
                   overflow-hidden
                   max-h-[92dvh] flex flex-col"
      >
        {/* ── Close button (floating) ── */}
        <button
          onClick={onClose}
          aria-label="Tutup detail menu"
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center
                     rounded-full bg-white border border-ink-200
                     text-ink-500 hover:text-ink-800 hover:border-ink-300
                     transition-colors shadow-soft"
        >
          <X size={15} />
        </button>

        {/* ── Image ── */}
        <div className="relative h-56 w-full flex-shrink-0 overflow-hidden bg-warm-100">
          {menu.image_url ? (
            <img
              src={menu.image_url}
              alt={menu.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <ImageOff size={40} className="text-warm-300" />
            </div>
          )}
          {/* Category badge over image */}
          <div className="absolute bottom-3 left-3">
            <Badge color={CATEGORY_COLORS[menu.category] ?? 'default'}>{menu.category}</Badge>
          </div>
          {/* Unavailable ribbon */}
          {!menu.is_available && (
            <div className="absolute inset-0 flex items-center justify-center bg-ink-900/55">
              <span className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-ink-700">
                Sedang Habis
              </span>
            </div>
          )}
        </div>

        {/* ── Body ── */}
        <div className="flex flex-1 flex-col overflow-y-auto p-5 gap-4">
          {/* Title + price */}
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-lg font-extrabold text-ink-900 leading-snug flex-1">
              {menu.name}
            </h2>
            <p className="flex-shrink-0 text-lg font-extrabold text-brand-600">
              {formatRupiah(menu.price)}
            </p>
          </div>

          {/* Full description */}
          {menu.description ? (
            <p className="text-sm text-ink-500 leading-relaxed">{menu.description}</p>
          ) : (
            <p className="text-sm text-ink-300 italic">Tidak ada deskripsi.</p>
          )}

          {/* Divider */}
          <div className="h-px bg-ink-100" />

          {/* CTA */}
          <button
            id={`modal-add-to-cart-${menu.id}`}
            onClick={handleAdd}
            disabled={!menu.is_available}
            className="btn-primary w-full py-3 text-base"
          >
            <ShoppingCart size={18} />
            {menu.is_available ? 'Tambah ke Keranjang' : 'Menu Tidak Tersedia'}
          </button>
        </div>
      </div>
    </div>
  );
}
