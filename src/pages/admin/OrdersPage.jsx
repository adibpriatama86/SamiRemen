import { RefreshCw } from 'lucide-react';
import OrdersTable from '../../components/admin/OrdersTable';
import Spinner from '../../components/ui/Spinner';
import { useOrders } from '../../hooks/useMenus';

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
}

export default function OrdersPage() {
  const { orders, loading, error, refetch } = useOrders();

  const total = orders.reduce((s, o) => s + Number(o.total_price), 0);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900">Data Pesanan</h1>
          <p className="text-sm text-stone-500 mt-1">
            {orders.length} pesanan · Total pendapatan{' '}
            <span className="font-bold text-amber-700">{formatRupiah(total)}</span>
          </p>
        </div>
        <button onClick={refetch} className="btn-secondary px-3 py-2 self-start" title="Refresh">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          <span className="ml-2 text-sm">Refresh</span>
        </button>
      </div>

      {loading ? (
        <Spinner size="lg" className="h-48" />
      ) : error ? (
        <p className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-600">{error}</p>
      ) : (
        <OrdersTable orders={orders} />
      )}
    </div>
  );
}
