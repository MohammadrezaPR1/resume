import { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const fieldInputCls =
  'w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-border-subtle text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:bg-surface transition-colors';

export const fieldLabelCls = 'block text-xs font-medium text-text-secondary mb-1.5';

/**
 * Floating Matte Toast Notification
 */
export const AdminToast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 left-5 z-[120] max-w-sm"
        >
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-sm bg-surface ${
              toast.type === 'error'
                ? 'border-red-400/50 text-red-700'
                : 'border-border-strong text-text-primary'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle size={16} className="text-red-600 shrink-0" />
            ) : (
              <CheckCircle2 size={16} className="text-sage shrink-0" />
            )}
            <span className="text-xs sm:text-sm font-medium leading-snug">
              {toast.message}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-text-muted hover:text-text-primary mr-1"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Clean Matte Slide-Over / Modal Dialog for Forms
 */
export const AdminModal = ({ open, onClose, title, subtitle, children }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] bg-text-primary/25 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] flex flex-col bg-surface border border-border-strong rounded-2xl overflow-hidden shadow-lg"
          >
            <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between gap-4 bg-canvas/60">
              <div>
                <h3 className="text-base font-bold text-text-primary">{title}</h3>
                {subtitle && (
                  <p className="text-xs text-text-secondary mt-0.5">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Interactive Chip / Tag Input (Press Enter or comma to add)
 */
export const TagInput = ({ tags = [], onChange, placeholder = 'Add item & press Enter...' }) => {
  const [draft, setDraft] = useState('');

  const addTag = (raw) => {
    const items = raw
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s && !tags.includes(s));
    if (items.length > 0) {
      onChange([...tags, ...items]);
    }
    setDraft('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(draft);
    } else if (e.key === 'Backspace' && !draft && tags.length > 0) {
      onChange(tags.slice(0, -1));
    }
  };

  return (
    <div
      dir="ltr"
      className="p-2.5 rounded-lg bg-canvas border border-border-subtle focus-within:border-accent focus-within:bg-surface transition-colors space-y-2"
    >
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border-subtle text-xs font-mono-label text-text-primary"
            >
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => onChange(tags.filter((t) => t !== tag))}
                className="text-text-muted hover:text-red-600"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-xs font-mono-label text-text-primary placeholder:text-text-muted focus:outline-none px-1 py-1"
        />
        {draft.trim() && (
          <button
            type="button"
            onClick={() => addTag(draft)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-surface-elevated border border-border-strong text-[11px] text-text-primary"
          >
            <Plus size={12} /> Add
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * Language Toggle Pill for Bilingual Forms (FA / EN / Both)
 */
export const LangModeSwitch = ({ value, onChange }) => (
  <div className="inline-flex p-1 rounded-lg bg-canvas border border-border-subtle">
    {[
      { id: 'both', label: 'دوزبانه' },
      { id: 'fa', label: 'فقط فارسی' },
      { id: 'en', label: 'English Only' },
    ].map((opt) => (
      <button
        key={opt.id}
        type="button"
        onClick={() => onChange(opt.id)}
        className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
          value === opt.id
            ? 'bg-surface text-text-primary border border-border-strong'
            : 'text-text-secondary hover:text-text-primary border border-transparent'
        }`}
      >
        {opt.label}
      </button>
    ))}
  </div>
);

/**
 * Two-Step Safe Delete Button (avoids accidental deletes without browser confirm())
 */
export const SafeDeleteButton = ({ onConfirm, label = 'حذف' }) => {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1 bg-red-500/10 border border-red-400/40 rounded-lg px-2 py-1">
        <button
          type="button"
          onClick={() => {
            setConfirming(false);
            onConfirm();
          }}
          className="text-[11px] font-semibold text-red-700 hover:underline px-1"
        >
          تایید {label}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="text-[11px] text-text-muted hover:text-text-primary px-1"
        >
          لغو
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="px-2.5 py-1.5 rounded-lg text-xs text-text-muted hover:text-red-600 hover:bg-red-500/5 border border-transparent hover:border-red-400/30 transition-colors"
    >
      {label}
    </button>
  );
};
