import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock } from 'lucide-react';

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr) {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium', timeStyle: 'short',
  }).format(new Date(dateStr));
}

function OrderRow({ order }) {
  const [expanded, setExpanded] = useState(false);
  const details = Array.isArray(order.order_details) ? order.order_details : [];

  return (
    <>
      <tr
        className="hover:bg-warm-50 transition-colors cursor-pointer"
        onClick={() => setExpanded((e) => !e)}
      >
        <td className="px-4 py-3 text-xs text-ink-400 font-mono">
          {order.id.slice(0, 8)}…
        </td>
        <td className="px-4 py-3 text-sm font-semibold text-ink-900">
          {order.customer_name}
        </td>
        <td className="px-4 py-3 text-sm font-bold text-brand-600 whitespace-nowrap">
          {formatRupiah(order.total_price)}
        </td>
        <td className="px-4 py-3">
          <span className="flex items-center gap-1 text-xs text-ink-400 whitespace-nowrap">
            <Clock size={11} />
            {formatDate(order.created_at)}
          </span>
        </td>
        <td className="px-4 py-3 text-ink-300">
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </td>
      </tr>
      {expanded && (
        <tr className="bg-warm-50">
          <td colSpan={5} className="px-6 py-3">
            <p className="text-xs font-bold text-ink-600 mb-2">Detail Pesanan:</p>
            <ul className="space-y-1">
              {details.map((item, i) => (
                <li key={i} className="flex justify-between text-xs text-ink-700">
                  <span>
                    {item.name}{' '}
                    <span className="text-ink-400">×{item.qty}</span>
                  </span>
                  <span className="font-semibold">{formatRupiah(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
          </td>
        </tr>
      )}
    </>
  );
}

export default function OrdersTable({ orders }) {
  if (!orders.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center
                      rounded-xl border border-ink-200">
        <p className="text-sm text-ink-400">Belum ada pesanan masuk.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-ink-200 bg-white">
      <table className="min-w-full divide-y divide-ink-100">
        <thead className="bg-warm-50">
          <tr>
            {['ID', 'Nama Pelanggan', 'Total', 'Waktu', ''].map((h, i) => (
              <th key={i}
                className="px-4 py-3 text-left text-xs font-bold text-ink-500 uppercase tracking-wide">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100 bg-white">
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
