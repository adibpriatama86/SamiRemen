import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/** Accessible modal — flat design, no heavy shadow */
export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-2xl' };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-[2px]" />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={`relative w-full ${sizes[size]} bg-white rounded-2xl border border-ink-200
                    animate-slide-in-up overflow-hidden`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-ink-200">
          <h2 id="modal-title" className="text-base font-bold text-ink-900">{title}</h2>
          <button onClick={onClose} className="btn-ghost p-2" aria-label="Tutup modal">
            <X size={17} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 max-h-[76vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
