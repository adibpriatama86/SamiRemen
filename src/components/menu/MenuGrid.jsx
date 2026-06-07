import MenuCard from './MenuCard';
import Spinner from '../ui/Spinner';
import EmptyState from '../ui/EmptyState';
import { UtensilsCrossed } from 'lucide-react';

export default function MenuGrid({ menus, loading, error }) {
  if (loading) return <Spinner size="lg" className="py-20" />;

  if (error) return (
    <EmptyState
      icon={UtensilsCrossed}
      title="Gagal memuat menu"
      description={error}
    />
  );

  if (!menus.length) return (
    <EmptyState
      icon={UtensilsCrossed}
      title="Belum ada menu"
      description="Menu untuk kategori ini belum tersedia. Silakan pilih kategori lain."
    />
  );

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {menus.map((menu) => (
        <MenuCard key={menu.id} menu={menu} />
      ))}
    </div>
  );
}
