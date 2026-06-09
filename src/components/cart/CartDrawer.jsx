import { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2, CheckCircle, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useCart } from '../../context/CartContext';
import { supabase } from '../../lib/supabase';
import { WA_PHONE_NUMBER } from '../../lib/constants';

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
  }).format(amount);
}

function buildWhatsAppMessage(customerName, items, totalPrice) {
  const lines = items.map(
    (i) => `  - ${i.name} x${i.qty} = ${formatRupiah(i.price * i.qty)}`
  );
  return encodeURIComponent(
    `*Halo SamiRemen!* 👋\n\n` +
    `Saya *${customerName}* ingin memesan:\n\n` +
    lines.join('\n') +
    `\n\n*Total: ${formatRupiah(totalPrice)}*\n\n` +
    `Mohon konfirmasinya, terima kasih! 🙏`
  );
}

export default function CartDrawer() {
  const {
    items, isOpen, closeCart,
    increment, decrement, removeItem,
    totalPrice, totalItems, clearCart,
  } = useCart();

  const [step, setStep] = useState('cart');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const handleClose = () => {
    closeCart();
    setTimeout(() => { setStep('cart'); reset(); setError(''); }, 320);
  };

  const onCheckout = async ({ customerName }) => {
    setSubmitting(true);
    setError('');
    try {
      const orderDetails = items.map(({ id, name, price, qty }) => ({ id, name, price, qty }));
      const { error: dbError } = await supabase.from('orders').insert({
        customer_name: customerName,
        total_price: totalPrice,
        order_details: orderDetails,
      });
      if (dbError) throw dbError;

      const msg = buildWhatsAppMessage(customerName, items, totalPrice);
      window.open(`https://wa.me/${WA_PHONE_NUMBER}?text=${msg}`, '_blank');
      clearCart();
      setStep('success');
    } catch (e) {
      setError(e.message ?? 'Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink-950/40 backdrop-blur-[2px] animate-fade-in"
          onClick={handleClose}
        />
      )}

      {/* ── Drawer panel ── */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-white border-l border-ink-200
                    flex flex-col transition-transform duration-300 ease-out
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Keranjang belanja"
      >

        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={19} className="text-brand-600" />
            <h2 className="text-base font-bold text-ink-900">
              {step === 'success' ? 'Pesanan Terkirim! 🎉' : `Keranjang (${totalItems})`}
            </h2>
          </div>
          <button onClick={handleClose} className="btn-ghost p-2" aria-label="Tutup keranjang">
            <X size={17} />
          </button>
        </div>

        {/* ────── CART STEP ────── */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20 gap-3">
                  <div className="h-16 w-16 rounded-2xl bg-warm-100 border border-ink-200 flex items-center justify-center">
                    <ShoppingBag size={28} className="text-warm-300" />
                  </div>
                  <p className="font-semibold text-ink-500 text-sm">Keranjangmu masih kosong</p>
                  <p className="text-xs text-ink-400">Yuk, pilih menu yang kamu suka!</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id}
                    className="flex items-center gap-3 rounded-xl border border-ink-200 bg-warm-50 p-3">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="h-14 w-14 rounded-lg object-cover flex-shrink-0 border border-ink-100"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-lg bg-warm-100 border border-ink-200 flex-shrink-0 flex items-center justify-center">
                        <ShoppingBag size={18} className="text-warm-300" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink-900 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-brand-600 font-bold mt-0.5">{formatRupiah(item.price)}</p>
                    </div>

                    {/* Qty controls */}
                    <div className="flex items-center gap-1">
                      <button onClick={() => decrement(item.id)} aria-label="Kurangi"
                        className="h-7 w-7 rounded-lg bg-white border border-ink-200 flex items-center justify-center
                                   hover:bg-warm-100 transition-colors">
                        <Minus size={11} />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-ink-900">{item.qty}</span>
                      <button onClick={() => increment(item.id)} aria-label="Tambah"
                        className="h-7 w-7 rounded-lg bg-brand-600 border border-brand-700 flex items-center justify-center
                                   hover:bg-brand-700 transition-colors">
                        <Plus size={11} className="text-white" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label="Hapus item"
                      className="ml-1 text-black hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={20} strokeWidth={2.5} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-ink-200 px-5 py-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-ink-500">Subtotal</span>
                  <span className="text-base font-extrabold text-ink-900">{formatRupiah(totalPrice)}</span>
                </div>
                <button
                  id="checkout-btn"
                  onClick={() => setStep('checkout')}
                  className="btn-primary w-full py-3 text-base"
                >
                  Pesan Sekarang →
                </button>
              </div>
            )}
          </>
        )}

        {/* ────── CHECKOUT STEP ────── */}
        {step === 'checkout' && (
          <form onSubmit={handleSubmit(onCheckout)} className="flex flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              <p className="text-sm text-ink-500 leading-relaxed">
                Masukkan namamu — pesanan akan dikonfirmasi via WhatsApp.
              </p>

              <div>
                <label htmlFor="customerName" className="label">Nama Kamu *</label>
                <input
                  id="customerName"
                  type="text"
                  placeholder="cth: Budi Santoso"
                  className={`input ${errors.customerName ? 'border-red-400 focus:ring-red-400/20' : ''}`}
                  {...register('customerName', {
                    required: 'Nama wajib diisi',
                    minLength: { value: 2, message: 'Nama minimal 2 karakter' },
                  })}
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-red-500">{errors.customerName.message}</p>
                )}
              </div>

              {/* Order summary */}
              <div className="rounded-xl border border-ink-200 bg-warm-50 p-4 space-y-2">
                <p className="text-xs font-bold text-ink-700 mb-3">Ringkasan Pesanan</p>
                {items.map((i) => (
                  <div key={i.id} className="flex justify-between text-xs text-ink-700">
                    <span>{i.name} <span className="text-ink-400">×{i.qty}</span></span>
                    <span className="font-semibold">{formatRupiah(i.price * i.qty)}</span>
                  </div>
                ))}
                <div className="border-t border-ink-200 pt-2.5 mt-2.5 flex justify-between text-sm font-bold text-ink-900">
                  <span>Total</span>
                  <span className="text-brand-600">{formatRupiah(totalPrice)}</span>
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-600">
                  {error}
                </p>
              )}
            </div>

            <div className="border-t border-ink-200 px-5 py-5 flex gap-3">
              <button type="button" onClick={() => setStep('cart')} className="btn-secondary flex-1">
                ← Kembali
              </button>
              <button
                type="submit"
                id="submit-order-btn"
                disabled={submitting}
                className="btn-primary flex-1"
              >
                {submitting
                  ? <><Loader2 size={15} className="animate-spin" /> Memproses...</>
                  : 'Konfirmasi & WA'}
              </button>
            </div>
          </form>
        )}

        {/* ────── SUCCESS STEP ────── */}
        {step === 'success' && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-green-50 border border-green-100">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-ink-900">Pesanan Terkirim!</h3>
              <p className="text-sm text-ink-400 mt-2 leading-relaxed">
                WhatsApp sudah terbuka untuk konfirmasi. Terima kasih sudah memesan di SamiRemen! 🎉
              </p>
            </div>
            <button onClick={handleClose} className="btn-primary w-full mt-4">
              Tutup
            </button>
          </div>
        )}
      </div>
    </>
  );
}
