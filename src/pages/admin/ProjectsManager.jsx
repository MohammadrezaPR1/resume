import { useState } from 'react';
import { Plus, Trash2, Edit2, Save, X, Upload } from 'lucide-react';
import { supabase, uploadProjectImage } from '../../lib/supabase';

const inputCls =
  'w-full px-3 py-2 rounded-lg bg-canvas border border-border-subtle text-sm text-text-primary focus:outline-none focus:border-accent';

const emptyProject = {
  slug: '',
  title_en: '',
  title_fa: '',
  category: 'ai',
  category_label_en: 'AI & NLP',
  category_label_fa: 'هوش مصنوعی و NLP',
  desc_en: '',
  desc_fa: '',
  tech_text: '',
  images: [],
  is_featured: true,
  sort_order: 1,
};

const ProjectsManager = ({ data, onSaved }) => {
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [manualImageUrl, setManualImageUrl] = useState('');
  const [error, setError] = useState('');

  const handleUploadFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setError('');
    try {
      const urls = [];
      for (const file of files) {
        const url = await uploadProjectImage(file);
        urls.push(url);
      }
      setForm((prev) => ({ ...prev, images: [...prev.images, ...urls] }));
    } catch (err) {
      setError(`خطا در آپلود تصویر: ${err.message}`);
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

  const handleRemoveImage = (idx) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setError('');

    const tech = form.tech_text
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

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
      tech,
      images: form.images,
      is_featured: Boolean(form.is_featured),
      sort_order: Number(form.sort_order) || 1,
    };

    const res = editingId
      ? await supabase.from('projects').update(payload).eq('id', editingId)
      : await supabase.from('projects').insert([payload]);

    if (res.error) {
      setError(`خطا در ذخیره پروژه: ${res.error.message}`);
      return;
    }

    setForm(emptyProject);
    setEditingId(null);
    onSaved();
  };

  const handleEdit = (p) => {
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
      tech_text: (p.tech || []).join(', '),
      images: Array.isArray(p.images) ? p.images : [],
      is_featured: Boolean(p.is_featured),
      sort_order: p.sort_order || 1,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!supabase) return;
    await supabase.from('projects').delete().eq('id', id);
    onSaved();
  };

  return (
    <div className="space-y-8">
      {/* Add / Edit Form */}
      <form onSubmit={handleSubmit} className="matte-card p-6 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
          <div>
            <h2 className="text-lg font-bold text-text-primary">
              {editingId ? 'ویرایش پروژه' : 'افزودن پروژه جدید'}
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              امکان ثبت مشخصات دوزبانه، تکنولوژی‌ها و آپلود مستقیم گالری تصاویر در Supabase Storage
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyProject);
              }}
              className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-primary"
            >
              <X size={14} /> انصراف از ویرایش
            </button>
          )}
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            placeholder="عنوان پروژه (فارسی)"
            className={inputCls}
            value={form.title_fa}
            onChange={(e) => setForm({ ...form, title_fa: e.target.value })}
            required
          />
          <input
            dir="ltr"
            placeholder="Project Title (EN)"
            className={inputCls}
            value={form.title_en}
            onChange={(e) => setForm({ ...form, title_en: e.target.value })}
            required
          />
          <select
            className={inputCls}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="ai">دسته فیلتر: AI &amp; Machine Learning</option>
            <option value="web">دسته فیلتر: Full-Stack Web</option>
          </select>
          <input
            type="number"
            placeholder="ترتیب نمایش (sort_order)"
            className={inputCls}
            value={form.sort_order}
            onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
          />
          <input
            placeholder="برچسب دسته (فارسی — مثلاً هوش مصنوعی و NLP)"
            className={inputCls}
            value={form.category_label_fa}
            onChange={(e) => setForm({ ...form, category_label_fa: e.target.value })}
          />
          <input
            dir="ltr"
            placeholder="Category Label (EN — e.g. AI & NLP)"
            className={inputCls}
            value={form.category_label_en}
            onChange={(e) => setForm({ ...form, category_label_en: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <textarea
            rows={3}
            placeholder="توضیحات پروژه (فارسی)"
            className={inputCls}
            value={form.desc_fa}
            onChange={(e) => setForm({ ...form, desc_fa: e.target.value })}
            required
          />
          <textarea
            rows={3}
            dir="ltr"
            placeholder="Project Description (EN)"
            className={inputCls}
            value={form.desc_en}
            onChange={(e) => setForm({ ...form, desc_en: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
          <input
            dir="ltr"
            placeholder="Technologies (comma separated: React, FastAPI, PyTorch)"
            className={inputCls}
            value={form.tech_text}
            onChange={(e) => setForm({ ...form, tech_text: e.target.value })}
          />
          <label className="inline-flex items-center gap-2.5 text-sm text-text-primary cursor-pointer select-none px-2">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              className="w-4 h-4 accent-accent"
            />
            <span>نمایش در بخش پروژه‌های منتخب (با اسلایدر تصویر)</span>
          </label>
        </div>

        {/* Images Gallery & Upload */}
        <div className="pt-4 border-t border-border-subtle space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-text-primary">
              تصاویر پروژه ({form.images.length})
            </span>
            <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-elevated border border-border-strong text-xs font-medium text-text-primary cursor-pointer hover:bg-border-subtle transition-colors">
              <Upload size={14} />
              <span>{uploading ? 'در حال آپلود...' : 'آپلود تصویر به Supabase'}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={uploading}
                onChange={handleUploadFiles}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex gap-2">
            <input
              dir="ltr"
              placeholder="یا لینک مستقیم تصویر را وارد کنید (https://... یا /path.png)"
              className={inputCls}
              value={manualImageUrl}
              onChange={(e) => setManualImageUrl(e.target.value)}
            />
            <button
              type="button"
              onClick={handleAddManualImage}
              className="px-3.5 py-2 rounded-lg bg-surface-elevated border border-border-strong text-xs font-medium text-text-primary shrink-0"
            >
              افزودن لینک
            </button>
          </div>

          {form.images.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 pt-2">
              {form.images.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="relative aspect-video rounded-lg overflow-hidden border border-border-subtle bg-canvas group"
                >
                  <img src={url} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 p-1 rounded bg-surface/90 text-text-primary hover:text-red-600 border border-border-subtle"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90"
        >
          {editingId ? <Save size={14} /> : <Plus size={14} />}
          {editingId ? 'ذخیره تغییرات پروژه' : 'ثبت پروژه جدید'}
        </button>
      </form>

      {/* Projects List */}
      <div className="matte-card p-6 space-y-4">
        <h3 className="text-base font-bold text-text-primary">
          لیست پروژه‌ها ({(data.projects || []).length})
        </h3>
        <div className="space-y-3">
          {(data.projects || []).map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-lg bg-canvas border border-border-subtle flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold text-text-primary">{p.title_fa}</p>
                  <span className="text-[11px] font-mono-label px-2 py-0.5 rounded bg-surface border border-border-subtle text-text-muted">
                    {p.is_featured ? 'Featured' : 'Additional'} · {p.category}
                  </span>
                </div>
                <p className="text-xs text-text-secondary truncate mt-1">{p.desc_fa}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleEdit(p)}
                  className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-surface"
                  title="ویرایش"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  className="p-1.5 rounded-md text-text-muted hover:text-red-600 hover:bg-surface"
                  title="حذف"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsManager;
