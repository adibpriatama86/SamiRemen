import { useState, useMemo } from 'react';
import Navbar from '../../components/layout/Navbar';
import CategoryFilter from '../../components/menu/CategoryFilter';
import MenuGrid from '../../components/menu/MenuGrid';
import CartDrawer from '../../components/cart/CartDrawer';
import { useMenus } from '../../hooks/useMenus';
import { APP_NAME, APP_TAGLINE } from '../../lib/constants';

export default function HomePage() {
  const { menus, loading, error } = useMenus();
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = useMemo(() => {
    let result = menus;

    if (selectedCategory !== 'Semua') {
      result = result.filter(
        (m) => m.category === selectedCategory
      );
    }

    if (searchTerm) {
      result = result.filter((m) =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return result;
  }, [menus, selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-warm-50">
      <Navbar />
      <CartDrawer />

      {/* ── Hero ── */}
      <section className="bg-brand-600 px-5 py-14 text-white">
        {/* Subtle texture: two overlapping circles */}
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-3 inline-block rounded-full border border-white/30 bg-white/15
                        px-3.5 py-1 text-xs font-semibold tracking-wide backdrop-blur-sm">
            🍛 Kantin Sekolah Terbaik
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {APP_NAME}
          </h1>
          <p className="mt-3 text-lg font-medium text-white/80">{APP_TAGLINE}</p>
          <p className="mt-2 text-sm text-white/60">
            Pilih menu, tambah ke keranjang, dan kami konfirmasi via WhatsApp.
          </p>
        </div>
      </section>

      {/* ── Thin accent bar ── */}
      <div className="h-1 bg-gradient-to-r from-brand-400 via-brand-600 to-brand-800" />

      {/* ── Menu Section ── */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        {/* Section header */}
        <div className="mb-6 flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="section-title">Menu Kami</h2>
              <p className="text-sm text-ink-400 mt-0.5">
                {loading ? 'Memuat...' : `${menus.length} pilihan tersedia`}
              </p>
            </div>

            <input
              type="text"
              placeholder="Cari menu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-72 rounded-xl border border-ink-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <CategoryFilter
            selected={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>

        <MenuGrid menus={filtered} loading={loading} error={error} />
      </section>

      {/* ── Footer ── */}
      <footer className="mt-12 border-t border-ink-200 bg-white py-8 text-center">
        <p className="text-sm text-ink-400">
          © {new Date().getFullYear()}{' '}
          <span className="font-bold text-brand-600">{APP_NAME}</span> — Kantin Sekolah
        </p>
        <p className="text-xs text-ink-300 mt-1">Dibuat dengan ❤️ untuk para pelajar</p>
      </footer>
    </div>
  );
}
