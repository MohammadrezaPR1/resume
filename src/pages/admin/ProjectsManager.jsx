import { useState, useMemo } from 'react';
import {
  Plus,
  Edit2,
  Save,
  Upload,
  Search,
  Image as ImageIcon,
  Star,
  X,
  ArrowUp,
} from 'lucide-react';
import { supabase, uploadProjectImage } from '../../lib/supabase';
import {
  AdminModal,
  TagInput,
  LangModeSwitch,
  SafeDeleteButton,
  fieldInputCls,
  fieldLabelCls,
} from './AdminUI';

const emptyProject = {
  slug: '',
  title_en: '',
  title_fa: '',
  category: 'ai',
  category_label_en: 'AI & NLP',
  category_label_fa: 'هوش مصنوعی و NLP',
  desc_en: '',
  desc_fa: '',
  tech: [],
  images: [],
  is_featured: true,
  sort_order: 1,
};

const ProjectsManager = ({ data, onSaved, notify }) => {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [langMode, setLangMode] = useState('both');
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [manualImageUrl, setManualImageUrl] = useState('');

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (data.projects || []).filter((p) => {
      if (filterCat !== 'all' && p.category !== filterCat) return false;
      if (!q) return true;
      return (
        (p.title_fa || '').toLowerCase().includes(q) ||
        (p.title_en || '').toLowerCase().includes(q) ||
        (p.tech || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [data.projects, search, filterCat]);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...emptyProject,
      sort_order: (data.projects?.length || 0) + 1,
    });
    setManualImageUrl('');
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      slug: p.slug || '',
      title_en: p.title_en || '',
      title_fa: p.title_fa || '',
      category: p.category || 'ai',
      category_label_en: p.category_label_en || '',
      category_label_fa: p.category_label_fa || '',
      desc_en: p.desc_en || '',
      desc_fa: p.desc_fa || '',
      tech: Array.isArray(p.tech) ? p.tech : [],
      images: Array.isArray(p.images) ? p.images : [],
      is_featured: Boolean(p.is_featured),
      sort_order: p.sort_order || 1,
    });
    setManualImageUrl('');
    setModalOpen(true);
  };

  const handleUploadFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    try {
      const urls = [];
      for (const file of files) {
        const url = await uploadProjectImage(file);
        urls.push(url);
      }
      setForm((prev) => ({ ...prev, images: [...prev.images, ...urls] }));
      notify(`${urls.length} تصویر با موفقیت آپلود شد.`);
    } catch (err) {
      notify(`خطا در آپلود تصویر: ${err.message}`, 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddManualImage = () => {
    const trimmed = manualImageUrl.trim();
    if (!trimmed) return;
    setForm((prev) => ({ ...prev, images: [...prev.images, trimmed] }));
    setManualImageUrl('');
  };

  const makeCover = (idx) => {
    if (idx === 0) return;
    setForm((prev) => {
      const next = [...prev.images];
      const [item] = next.splice(idx, 1);
      next.unshift(item);
      return { ...prev, images: next };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);

    const slug =
      form.slug.trim() ||
      form.title_en
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString().slice(-4);

    const payload = {
      slug,
      title_en: form.title_en,
      title_fa: form.title_fa,
      category: form.category,
      category_label_en: form.category_label_en,
      category_label_fa: form.category_label_fa,
      desc_en: form.desc_en,
      desc_fa: form.desc_fa,
      tech: form.tech,
      images: form.images,
      is_featured: Boolean(form.is_featured),
      sort_order: Number(form.sort_order) || 1,
    };

    const res = editingId
      ? await supabase.from('projects').update(payload).eq('id', editingId)
      : await supabase.from('projects').insert([payload]);

    setSaving(false);
    if (res.error) {
      notify(`خطا در ذخیره پروژه: ${res.error.message}`, 'error');
      return;
    }

    setModalOpen(false);
    notify(editingId ? 'تغییرات پروژه ذخیره شد.' : 'پروژه جدید با موفقیت اضافه شد.');
    onSaved();
  };

  const handleDelete = async (id) => {
    if (!supabase) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      notify(`خطا در حذف: ${error.message}`, 'error');
      return;
    }
    notify('پروژه حذف شد.');
    onSaved();
  };

  const showFa = langMode === 'both' || langMode === 'fa';
  const showEn = langMode === 'both' || langMode === 'en';

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="matte-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              size={15}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو در عنوان یا تکنولوژی..."
              className="w-full pr-9 pl-3 py-2 rounded-lg bg-canvas border border-border-subtle text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
            />
          </div>

          <div className="inline-flex p-1 rounded-lg bg-canvas border border-border-subtle">
            {[
              { id: 'all', label: 'همه' },
              { id: 'ai', label: 'AI & ML' },
              { id: 'web', label: 'Web' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterCat(f.id)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filterCat === f.id
                    ? 'bg-surface text-text-primary border border-border-strong'
                    : 'text-text-secondary hover:text-text-primary border border-transparent'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-text-primary text-canvas text-xs sm:text-sm font-medium hover:bg-text-primary/90 transition-colors shrink-0"
        >
          <Plus size={15} />
          <span>پروژه جدید</span>
        </button>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="matte-card p-12 text-center space-y-2">
          <p className="text-sm font-semibold text-text-primary">پروژه‌ای یافت نشد</p>
          <p className="text-xs text-text-muted">فیلترها را تغییر دهید یا یک پروژه جدید اضافه کنید.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((p) => {
            const cover = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : null;
            return (
              <div
                key={p.id}
                className="matte-card matte-card-hover overflow-hidden flex flex-col"
              >
                <div className="p-4 flex gap-4 items-start">
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-xl bg-canvas border border-border-subtle overflow-hidden shrink-0 flex items-center justify-center">
                    {cover ? (
                      <img src={cover} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon size={20} className="text-text-muted" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {p.is_featured && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent/12 text-accent text-[10px] font-medium">
                          <Star size={10} /> منتخب
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded bg-canvas border border-border-subtle text-[10px] font-mono-label text-text-muted">
                        {p.category_label_fa || p.category}
                      </span>
                      {Array.isArray(p.images) && p.images.length > 0 && (
                        <span className="text-[10px] font-mono-label text-text-muted">
                          {p.images.length} img
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm font-bold text-text-primary truncate">
                      {p.title_fa}
                    </h3>
                    <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                      {p.desc_fa}
                    </p>
                  </div>
                </div>

                {/* Tech & Actions Footer */}
                <div className="px-4 py-3 mt-auto border-t border-border-subtle bg-canvas/50 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1 min-w-0" dir="ltr">
                    {(p.tech || []).slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-surface border border-border-subtle text-[10px] font-mono-label text-text-secondary"
                      >
                        {t}
                      </span>
                    ))}
                    {(p.tech || []).length > 4 && (
                      <span className="text-[10px] font-mono-label text-text-muted self-center px-1">
                        +{p.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface border border-transparent hover:border-border-subtle transition-colors"
                    >
                      <Edit2 size={13} />
                      <span>ویرایش</span>
                    </button>
                    <SafeDeleteButton onConfirm={() => handleDelete(p.id)} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'ویرایش پروژه' : 'افزودن پروژه جدید'}
        subtitle="مشخصات پروژه، تگ‌های تکنولوژی و گالری تصاویر را مدیریت کنید."
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <LangModeSwitch value={langMode} onChange={setLangMode} />
            <label className="inline-flex items-center gap-2 text-xs font-medium text-text-primary cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                className="w-4 h-4 accent-accent"
              />
              <span>پروژه منتخب (نمایش با اسلایدر)</span>
            </label>
          </div>

          <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
            {showFa && (
              <div>
                <label className={fieldLabelCls}>عنوان پروژه (فارسی)</label>
                <input
                  className={fieldInputCls}
                  value={form.title_fa}
                  onChange={(e) => setForm({ ...form, title_fa: e.target.value })}
                  required
                />
              </div>
            )}
            {showEn && (
              <div>
                <label className={fieldLabelCls}>Project Title (EN)</label>
                <input
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.title_en}
                  onChange={(e) => setForm({ ...form, title_en: e.target.value })}
                  required
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={fieldLabelCls}>دسته‌بندی فیلتر</label>
              <select
                className={fieldInputCls}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="ai">هوش مصنوعی و ML (ai)</option>
                <option value="web">فول‌استک وب (web)</option>
              </select>
            </div>
            <div>
              <label className={fieldLabelCls}>ترتیب نمایش</label>
              <input
                type="number"
                className={fieldInputCls}
                value={form.sort_order}
                onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
              />
            </div>
          </div>

          <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
            {showFa && (
              <div>
                <label className={fieldLabelCls}>برچسب دسته (فارسی)</label>
                <input
                  className={fieldInputCls}
                  value={form.category_label_fa}
                  onChange={(e) => setForm({ ...form, category_label_fa: e.target.value })}
                />
              </div>
            )}
            {showEn && (
              <div>
                <label className={fieldLabelCls}>Category Label (EN)</label>
                <input
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.category_label_en}
                  onChange={(e) => setForm({ ...form, category_label_en: e.target.value })}
                />
              </div>
            )}
          </div>

          <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
            {showFa && (
              <div>
                <label className={fieldLabelCls}>توضیحات (فارسی)</label>
                <textarea
                  rows={3}
                  className={fieldInputCls}
                  value={form.desc_fa}
                  onChange={(e) => setForm({ ...form, desc_fa: e.target.value })}
                  required
                />
              </div>
            )}
            {showEn && (
              <div>
                <label className={fieldLabelCls}>Description (EN)</label>
                <textarea
                  rows={3}
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.desc_en}
                  onChange={(e) => setForm({ ...form, desc_en: e.target.value })}
                  required
                />
              </div>
            )}
          </div>

          <div>
            <label className={fieldLabelCls}>تکنولوژی‌ها (تایپ کن و Enter بزن)</label>
            <TagInput
              tags={form.tech}
              onChange={(tech) => setForm({ ...form, tech })}
              placeholder="React, FastAPI, PyTorch..."
            />
          </div>

          {/* Images Upload Section */}
          <div className="pt-4 border-t border-border-subtle space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-text-primary">
                گالری تصاویر ({form.images.length})
              </label>
              <span className="text-[11px] text-text-muted">اولین تصویر به عنوان کاور نمایش داده می‌شود</span>
            </div>

            <label className="flex flex-col items-center justify-center gap-2 p-5 rounded-xl border border-dashed border-border-strong bg-canvas/70 hover:bg-canvas cursor-pointer transition-colors">
              <Upload size={18} className="text-accent" />
              <span className="text-xs font-medium text-text-primary">
                {uploading ? 'در حال آپلود به Supabase Storage...' : 'کلیک برای انتخاب و آپلود تصاویر'}
              </span>
              <span className="text-[11px] text-text-muted">PNG, JPG, WebP (چندتایی مجاز است)</span>
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={uploading}
                onChange={handleUploadFiles}
                className="hidden"
              />
            </label>

            <div className="flex gap-2">
              <input
                dir="ltr"
                placeholder="یا لینک مستقیم تصویر (https://... یا /path.png)"
                className={fieldInputCls}
                value={manualImageUrl}
                onChange={(e) => setManualImageUrl(e.target.value)}
              />
              <button
                type="button"
                onClick={handleAddManualImage}
                className="px-4 py-2 rounded-lg bg-surface-elevated border border-border-strong text-xs font-medium text-text-primary hover:bg-border-subtle shrink-0"
              >
                افزودن لینک
              </button>
            </div>

            {form.images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 pt-1">
                {form.images.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="relative aspect-video rounded-lg overflow-hidden border border-border-subtle bg-canvas group"
                  >
                    <img src={url} alt="" className="w-full h-full object-cover" />
                    {idx === 0 && (
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-text-primary/80 text-canvas text-[9px] font-medium">
                        کاور
                      </span>
                    )}
                    <div className="absolute top-1 left-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {idx > 0 && (
                        <button
                          type="button"
                          onClick={() => makeCover(idx)}
                          title="انتخاب به عنوان کاور"
                          className="p-1 rounded bg-surface/95 text-text-primary hover:text-accent border border-border-subtle"
                        >
                          <ArrowUp size={11} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== idx),
                          }))
                        }
                        title="حذف تصویر"
                        className="p-1 rounded bg-surface/95 text-text-primary hover:text-red-600 border border-border-subtle"
                      >
                        <X size={11} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-border-subtle flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary hover:text-text-primary"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90 disabled:opacity-50"
            >
              <Save size={14} />
              <span>{saving ? 'در حال ذخیره...' : editingId ? 'ذخیره تغییرات' : 'ثبت پروژه'}</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
};

export default ProjectsManager;
