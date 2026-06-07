import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(null);

let nextId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current[id]);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, { type = 'success', duration = 2800 } = {}) => {
      const id = ++nextId;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]); // max 4 stacked
      timers.current[id] = setTimeout(() => dismiss(id), duration);
      return id;
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ addToast, dismiss }}>
      {children}
      <ToastList toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

/* ── Toast List — top-right, just below the navbar ── */
function ToastList({ toasts, onDismiss }) {
  if (!toasts.length) return null;
  return (
    <div
      aria-live="polite"
      className="fixed top-20 right-4 z-[999] flex flex-col items-end gap-2 pointer-events-none"
    >
      {/* Newest toast at the top */}
      {[...toasts].reverse().map((t) => (
        <Toast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

const TYPE_STYLES = {
  success: 'bg-ink-900 text-white border-ink-800',
  error:   'bg-red-600   text-white border-red-700',
  info:    'bg-brand-600 text-white border-brand-700',
};

const TYPE_ICONS = {
  success: '✅',
  error:   '❌',
  info:    'ℹ️',
};

function Toast({ toast, onDismiss }) {
  return (
    <div
      role="status"
      className={`pointer-events-auto flex items-center gap-3 rounded-2xl border px-5 py-3 shadow-soft-md text-sm font-semibold
        animate-toast-in select-none cursor-pointer
        ${TYPE_STYLES[toast.type] ?? TYPE_STYLES.success}`}
      onClick={() => onDismiss(toast.id)}
    >
      <span className="text-base leading-none">{TYPE_ICONS[toast.type]}</span>
      <span>{toast.message}</span>
    </div>
  );
}
