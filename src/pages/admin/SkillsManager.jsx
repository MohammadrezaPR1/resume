import { useState } from 'react';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const inputCls =
  'w-full px-3 py-2 rounded-lg bg-canvas border border-border-subtle text-sm text-text-primary focus:outline-none focus:border-accent';

const emptyGroup = {
  title_en: '',
  title_fa: '',
  icon_key: 'brain',
  skills_text: '',
  sort_order: 1,
};

const SkillsManager = ({ data, onSaved }) => {
  const [form, setForm] = useState(emptyGroup);
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    const skills = form.skills_text
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title_en: form.title_en,
      title_fa: form.title_fa,
      icon_key: form.icon_key,
      skills,
      sort_order: Number(form.sort_order) || 1,
    };

    if (editingId) {
      await supabase.from('skill_groups').update(payload).eq('id', editingId);
    } else {
      await supabase.from('skill_groups').insert([payload]);
    }

    setForm(emptyGroup);
    setEditingId(null);
    onSaved();
  };

  const handleEdit = (group) => {
    setEditingId(group.id);
    setForm({
      title_en: group.title_en || '',
      title_fa: group.title_fa || '',
      icon_key: group.icon_key || 'brain',
      skills_text: (group.skills || []).join(', '),
      sort_order: group.sort_order || 1,
    });
  };

  const handleDelete = async (id) => {
    if (!supabase) return;
    await supabase.from('skill_groups').delete().eq('id', id);
    onSaved();
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="matte-card p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <h2 className="text-lg font-bold text-text-primary">
            {editingId ? 'ویرایش دسته مهارت' : 'افزودن دسته مهارت جدید'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyGroup);
              }}
              className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-primary"
            >
              <X size={14} /> انصراف
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            placeholder="عنوان دسته (فارسی — مثلاً هوش مصنوعی و NLP)"
            className={inputCls}
            value={form.title_fa}
            onChange={(e) => setForm({ ...form, title_fa: e.target.value })}
            required
          />
          <input
            dir="ltr"
            placeholder="Group Title (EN — e.g. AI & NLP)"
            className={inputCls}
            value={form.title_en}
            onChange={(e) => setForm({ ...form, title_en: e.target.value })}
            required
          />
          <select
            className={inputCls}
            value={form.icon_key}
            onChange={(e) => setForm({ ...form, icon_key: e.target.value })}
          >
            <option value="brain">آیکون Brain (AI &amp; NLP)</option>
            <option value="database">آیکون Database (ML &amp; Data)</option>
            <option value="server">آیکون Server (Backend)</option>
            <option value="layout">آیکون Layout (Frontend)</option>
          </select>
          <input
            type="number"
            placeholder="ترتیب نمایش"
            className={inputCls}
            value={form.sort_order}
            onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-text-muted">
            مهارت‌ها را با کاما ( , ) جدا کنید:
          </label>
          <textarea
            rows={3}
            dir="ltr"
            placeholder="PyTorch, TensorFlow, FastAPI, React.js, Tailwind CSS"
            className={inputCls}
            value={form.skills_text}
            onChange={(e) => setForm({ ...form, skills_text: e.target.value })}
            required
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90"
        >
          {editingId ? <Save size={14} /> : <Plus size={14} />}
          {editingId ? 'ذخیره تغییرات' : 'افزودن دسته مهارت'}
        </button>
      </form>

      <div className="matte-card p-6 space-y-4">
        <h3 className="text-base font-bold text-text-primary">
          دسته‌بندی‌های فعلی ({(data.skillGroups || []).length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(data.skillGroups || []).map((group) => (
            <div
              key={group.id}
              className="p-4 rounded-lg bg-canvas border border-border-subtle space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-text-primary">{group.title_fa}</p>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleEdit(group)}
                    className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-surface"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(group.id)}
                    className="p-1.5 rounded-md text-text-muted hover:text-red-600 hover:bg-surface"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5" dir="ltr">
                {(group.skills || []).map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 text-[11px] font-mono-label bg-surface border border-border-subtle rounded text-text-secondary"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsManager;
