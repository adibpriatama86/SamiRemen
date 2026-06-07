import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Upload, X, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { MENU_CATEGORIES, MENU_IMAGES_BUCKET } from '../../lib/constants';

const CATEGORIES = MENU_CATEGORIES.filter((c) => c !== 'Semua');

export default function MenuForm({ menu, onSuccess, onCancel }) {
  const isEdit = Boolean(menu);
  const [uploading,    setUploading]    = useState(false);
  const [imagePreview, setImagePreview] = useState(menu?.image_url ?? null);
  const [imageFile,    setImageFile]    = useState(null);
  const [submitting,   setSubmitting]   = useState(false);
  const [serverError,  setServerError]  = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      name:         menu?.name         ?? '',
      price:        menu?.price        ?? '',
      category:     menu?.category     ?? CATEGORIES[0],
      description:  menu?.description  ?? '',
      is_available: menu?.is_available ?? true,
    },
  });

  useEffect(() => {
    if (menu) {
      reset({
        name:         menu.name,
        price:        menu.price,
        category:     menu.category,
        description:  menu.description ?? '',
        is_available: menu.is_available,
      });
      setImagePreview(menu.image_url ?? null);
    }
  }, [menu, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const uploadImage = async () => {
    if (!imageFile) return imagePreview;
    setUploading(true);
    const ext      = imageFile.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage
      .from(MENU_IMAGES_BUCKET)
      .upload(fileName, imageFile, { upsert: true });
    setUploading(false);
    if (error) throw new Error('Gagal upload gambar: ' + error.message);
    const { data } = supabase.storage.from(MENU_IMAGES_BUCKET).getPublicUrl(fileName);
    return data.publicUrl;
  };

  const onSubmit = async (formData) => {
    setSubmitting(true);
    setServerError('');
    try {
      const imageUrl = await uploadImage();
      const payload  = {
        name:         formData.name,
        price:        Number(formData.price),
        category:     formData.category,
        description:  formData.description,
        is_available: formData.is_available,
        image_url:    imageUrl,
      };

      if (isEdit) {
        const { error } = await supabase.from('menus').update(payload).eq('id', menu.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('menus').insert(payload);
        if (error) throw error;
      }
      onSuccess();
    } catch (e) {
      setServerError(e.message ?? 'Terjadi kesalahan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Image upload */}
      <div>
        <label className="label">Foto Menu</label>
        <div className="mt-1 flex items-start gap-4">
          <div className="h-24 w-24 rounded-xl overflow-hidden bg-warm-100 border border-ink-200 flex-shrink-0">
            {imagePreview
              ? <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
              : <div className="flex h-full w-full items-center justify-center">
                  <Upload size={22} className="text-warm-300" />
                </div>
            }
          </div>
          <div className="flex-1">
            <label
              htmlFor="image-upload"
              className="btn-secondary cursor-pointer text-xs inline-flex"
            >
              <Upload size={13} />
              {imagePreview ? 'Ganti Foto' : 'Pilih Foto'}
            </label>
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={handleImageChange}
            />
            <p className="text-xs text-ink-400 mt-2">JPG, PNG, WEBP. Maks 5MB.</p>
          </div>
          {imagePreview && (
            <button
              type="button"
              onClick={() => { setImagePreview(null); setImageFile(null); }}
              className="text-ink-300 hover:text-red-500 transition-colors"
            >
              <X size={17} />
            </button>
          )}
        </div>
      </div>

      {/* Name */}
      <div>
        <label htmlFor="menu-name" className="label">Nama Menu *</label>
        <input
          id="menu-name"
          type="text"
          placeholder="cth: Nasi Remen Ayam"
          className={`input ${errors.name ? 'border-red-400' : ''}`}
          {...register('name', { required: 'Nama menu wajib diisi' })}
        />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
      </div>

      {/* Price & Category */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="menu-price" className="label">Harga (Rp) *</label>
          <input
            id="menu-price"
            type="number"
            min={0}
            placeholder="15000"
            className={`input ${errors.price ? 'border-red-400' : ''}`}
            {...register('price', {
              required:      'Harga wajib diisi',
              min:           { value: 0, message: 'Harga tidak boleh negatif' },
              valueAsNumber: true,
            })}
          />
          {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>}
        </div>
        <div>
          <label htmlFor="menu-category" className="label">Kategori *</label>
          <select
            id="menu-category"
            className="input"
            {...register('category', { required: true })}
          >
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="menu-description" className="label">Deskripsi</label>
        <textarea
          id="menu-description"
          rows={3}
          placeholder="Deskripsi singkat tentang menu ini..."
          className="input resize-none"
          {...register('description')}
        />
      </div>

      {/* Availability */}
      <div className="flex items-center gap-3">
        <input
          id="menu-available"
          type="checkbox"
          className="h-4 w-4 accent-brand-600 rounded"
          {...register('is_available')}
        />
        <label htmlFor="menu-available" className="text-sm font-medium text-ink-700 cursor-pointer">
          Menu tersedia (tampil di katalog)
        </label>
      </div>

      {serverError && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-600">
          {serverError}
        </p>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-1">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">
          Batal
        </button>
        <button
          type="submit"
          id="save-menu-btn"
          disabled={submitting || uploading}
          className="btn-primary flex-1"
        >
          {(submitting || uploading) ? (
            <><Loader2 size={15} className="animate-spin" /> Menyimpan...</>
          ) : (
            isEdit ? 'Simpan Perubahan' : 'Tambah Menu'
          )}
        </button>
      </div>
    </form>
  );
}
