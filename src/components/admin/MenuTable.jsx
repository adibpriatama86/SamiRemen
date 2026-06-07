import { useState } from 'react';
import { Edit2, Trash2, CheckCircle, XCircle, ImageOff, AlertTriangle, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import Badge from '../ui/Badge';

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
  }).format(amount);
}

export default function MenuTable({ menus, onEdit, onDelete }) {
  const [deletingId, setDeletingId] = useState(null);
  const [confirmId,  setConfirmId]  = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    const { error } = await supabase.from('menus').delete().eq('id', id);
    setDeletingId(null);
    setConfirmId(null);
    if (!error) onDelete();
  };

  if (!menus.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center rounded-xl border border-ink-200">
        <AlertTriangle size={32} className="text-warm-300 mb-3" />
        <p className="text-sm text-ink-400">Belum ada menu. Tambahkan menu pertama!</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-ink-200 bg-white">
      <table className="min-w-full divide-y divide-ink-100">
        <thead className="bg-warm-50">
          <tr>
            {['Foto', 'Nama Menu', 'Kategori', 'Harga', 'Tersedia', 'Aksi'].map((h) => (
              <th key={h}
                className="px-4 py-3 text-left text-xs font-bold text-ink-500 uppercase tracking-wide">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100 bg-white">
          {menus.map((menu) => (
            <tr key={menu.id} className="hover:bg-warm-50 transition-colors">
              {/* Image */}
              <td className="px-4 py-3">
                <div className="h-11 w-11 rounded-lg overflow-hidden bg-warm-100 border border-ink-200 flex-shrink-0">
                  {menu.image_url
                    ? <img src={menu.image_url} alt={menu.name} className="h-full w-full object-cover" />
                    : <div className="flex h-full w-full items-center justify-center">
                        <ImageOff size={14} className="text-warm-300" />
                      </div>
                  }
                </div>
              </td>
              {/* Name */}
              <td className="px-4 py-3">
                <p className="text-sm font-semibold text-ink-900 max-w-[180px] line-clamp-1">{menu.name}</p>
                {menu.description && (
                  <p className="text-xs text-ink-400 line-clamp-1 mt-0.5">{menu.description}</p>
                )}
              </td>
              {/* Category */}
              <td className="px-4 py-3">
                <Badge color={menu.category === 'Makanan' ? 'terracotta' : menu.category === 'Minuman' ? 'blue' : 'sage'}>
                  {menu.category}
                </Badge>
              </td>
              {/* Price */}
              <td className="px-4 py-3 text-sm font-bold text-brand-600 whitespace-nowrap">
                {formatRupiah(menu.price)}
              </td>
              {/* Available */}
              <td className="px-4 py-3">
                {menu.is_available
                  ? <CheckCircle size={17} className="text-green-500" />
                  : <XCircle    size={17} className="text-ink-300" />
                }
              </td>
              {/* Actions */}
              <td className="px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <button
                    id={`edit-menu-${menu.id}`}
                    onClick={() => onEdit(menu)}
                    className="h-8 w-8 rounded-lg border border-ink-200 bg-white flex items-center justify-center
                               text-brand-600 hover:bg-brand-50 hover:border-brand-200 transition-colors"
                    aria-label={`Edit ${menu.name}`}
                  >
                    <Edit2 size={13} />
                  </button>

                  {confirmId === menu.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleDelete(menu.id)}
                        disabled={deletingId === menu.id}
                        className="rounded-lg bg-red-500 border border-red-600 px-2 py-1
                                   text-xs font-semibold text-white hover:bg-red-600 disabled:opacity-50"
                      >
                        {deletingId === menu.id
                          ? <Loader2 size={11} className="animate-spin" />
                          : 'Ya'}
                      </button>
                      <button
                        onClick={() => setConfirmId(null)}
                        className="rounded-lg border border-ink-200 px-2 py-1 text-xs text-ink-600 hover:bg-warm-50"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      id={`delete-menu-${menu.id}`}
                      onClick={() => setConfirmId(menu.id)}
                      className="h-8 w-8 rounded-lg border border-ink-200 bg-white flex items-center justify-center
                                 text-ink-400 hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-colors"
                      aria-label={`Hapus ${menu.name}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
