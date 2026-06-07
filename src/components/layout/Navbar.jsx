import { useEffect, useRef, useState } from 'react';
import { ShoppingCart, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { APP_NAME } from '../../lib/constants';

export default function Navbar() {
  const { totalItems, toggleCart } = useCart();
  const [added, setAdded] = useState(false);
  const prevTotal = useRef(totalItems);

  // Detect when totalItems increases (i.e. an item was added)
  useEffect(() => {
    if (totalItems > prevTotal.current) {
      setAdded(true);
      const timer = setTimeout(() => setAdded(false), 600);
      return () => clearTimeout(timer);
    }
    prevTotal.current = totalItems;
  }, [totalItems]);

  return (
    <header className="sticky top-0 z-30 w-full bg-white border-b border-ink-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600">
            <UtensilsCrossed size={19} className="text-white" />
          </div>
          <div>
            <span className="text-base font-extrabold text-ink-900 tracking-tight">{APP_NAME}</span>
            <p className="text-[10px] font-semibold text-brand-600 leading-none mt-px">Kantin Sekolah</p>
          </div>
        </div>

        {/* Cart button — animates briefly to soft green when an item is added */}
        <button
          id="cart-toggle-btn"
          onClick={toggleCart}
          aria-label={`Buka keranjang, ${totalItems} item`}
          className={`relative flex items-center gap-2 rounded-xl border
                      px-4 py-2.5 text-sm font-semibold
                      transition-all duration-200
                      active:scale-[0.97]
                      ${added
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700 scale-110'
                        : 'bg-accent-600 border-accent-700 text-white hover:bg-accent-700'
                      }`}
        >
          <ShoppingCart size={17} />
          <span className="hidden sm:inline">Keranjang</span>

          {totalItems > 0 && (
            <span
              className={`absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center
                          rounded-full text-[10px] font-extrabold border-2
                          transition-colors duration-200
                          ${added
                            ? 'bg-emerald-600 border-emerald-50 text-white'
                            : 'bg-white border-accent-600 text-accent-600'
                          }`}
            >
              {totalItems > 9 ? '9+' : totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
