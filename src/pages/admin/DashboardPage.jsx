import { useMemo } from 'react';
import { LayoutDashboard, UtensilsCrossed, ShoppingBag, TrendingUp } from 'lucide-react';
import MetricCard from '../../components/admin/MetricCard';
import OrdersTable from '../../components/admin/OrdersTable';
import Spinner from '../../components/ui/Spinner';
import { useMenus, useOrders } from '../../hooks/useMenus';

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
  }).format(amount);
}

function isTodayStr(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getFullYear() === now.getFullYear()
      && d.getMonth()    === now.getMonth()
      && d.getDate()     === now.getDate();
}

export default function DashboardPage() {
  const { menus,  loading: ml } = useMenus();
  const { orders, loading: ol } = useOrders();

  const todayOrders  = useMemo(() => orders.filter((o) => isTodayStr(o.created_at)), [orders]);
  const todayRevenue = useMemo(() => todayOrders.reduce((s, o) => s + Number(o.total_price), 0), [todayOrders]);
  const totalRevenue = useMemo(() => orders.reduce((s, o) => s + Number(o.total_price), 0), [orders]);

  if (ml || ol) return <Spinner size="lg" className="h-64" />;

  return (
    <div className="space-y-7 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900">Dashboard</h1>
        <p className="text-sm text-ink-400 mt-1">Selamat datang kembali, Admin 👋</p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={UtensilsCrossed}
          label="Total Menu"
          value={menus.length}
          color="brand"
          trend={`${menus.filter((m) => m.is_available).length} menu tersedia`}
        />
        <MetricCard
          icon={ShoppingBag}
          label="Pesanan Hari Ini"
          value={todayOrders.length}
          color="blue"
          trend="per hari ini"
        />
        <MetricCard
          icon={TrendingUp}
          label="Pendapatan Hari Ini"
          value={formatRupiah(todayRevenue)}
          color="green"
          trend="dari pesanan hari ini"
        />
        <MetricCard
          icon={LayoutDashboard}
          label="Total Pendapatan"
          value={formatRupiah(totalRevenue)}
          color="ink"
          trend={`dari ${orders.length} pesanan`}
        />
      </div>

      {/* Recent orders */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-ink-900">Pesanan Terbaru</h2>
          <span className="text-xs text-ink-400">{orders.length} total</span>
        </div>
        <OrdersTable orders={orders.slice(0, 10)} />
      </div>
    </div>
  );
}
