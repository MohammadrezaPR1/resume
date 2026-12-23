import { useState } from 'react';
import { Plus, Edit2, Save, Brain, Database, Server, Layout } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import {
  AdminModal,
  TagInput,
  SafeDeleteButton,
  fieldInputCls,
  fieldLabelCls,
} from './AdminUI';

const iconMap = {
  brain: <Brain size={16} className="text-accent" />,
  database: <Database size={16} className="text-sage" />,
  server: <Server size={16} className="text-sand" />,
  layout: <Layout size={16} className="text-text-secondary" />,
};

const emptyGroup = {
  title_en: '',
  title_fa: '',
  icon_key: 'brain',
  skills: [],
  sort_order: 1,
};

const SkillsManager = ({ data, onSaved, notify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyGroup);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...emptyGroup,
      sort_order: (data.skillGroups?.length || 0) + 1,
    });
    setModalOpen(true);
  };

  const openEdit = (group) => {
    setEditingId(group.id);
    setForm({
      title_en: group.title_en || '',
      title_fa: group.title_fa || '',
      icon_key: group.icon_key || 'brain',
      skills: Array.isArray(group.skills) ? group.skills : [],
      sort_order: group.sort_order || 1,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);

    const payload = {
      title_en: form.title_en,
      title_fa: form.title_fa,
      icon_key: form.icon_key,
      skills: form.skills,
      sort_order: Number(form.sort_order) || 1,
    };

    const res = editingId
      ? await supabase.from('skill_groups').update(payload).eq('id', editingId)
      : await supabase.from('skill_groups').insert([payload]);

    setSaving(false);
    if (res.error) {
      notify(`خطا در ذخیره مهارت‌ها: ${res.error.message}`, 'error');
      return;
    }

    setModalOpen(false);
    notify(editingId ? 'دسته مهارت بروزرسانی شد.' : 'دسته مهارت جدید اضافه شد.');
    onSaved();
  };

  const handleDelete = async (id) => {
    if (!supabase) return;
    const { error } = await supabase.from('skill_groups').delete().eq('id', id);
    if (error) {
      notify(`خطا در حذف: ${error.message}`, 'error');
      return;
    }
    notify('دسته مهارت حذف شد.');
    onSaved();
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="matte-card p-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-text-primary">دسته‌بندی مهارت‌ها</p>
          <p className="text-xs text-text-secondary">
            مهارت‌ها در ۴ کارت مجزا در بخش Technical Stack نمایش داده می‌شوند.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-text-primary text-canvas text-xs sm:text-sm font-medium hover:bg-text-primary/90 shrink-0"
        >
          <Plus size={15} />
          <span>دسته جدید</span>
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(data.skillGroups || []).map((group) => (
          <div key={group.id} className="matte-card matte-card-hover flex flex-col">
            <div className="p-5 flex items-center justify-between gap-3 border-b border-border-subtle">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded-lg bg-canvas border border-border-subtle shrink-0">
                  {iconMap[group.icon_key] || iconMap.brain}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-text-primary truncate">
                    {group.title_fa}
                  </h3>
                  <p className="text-[11px] font-mono-label text-text-muted truncate" dir="ltr">
                    {group.title_en}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono-label text-text-muted shrink-0">
                {(group.skills || []).length} skills
              </span>
            </div>

            <div className="p-5 flex flex-wrap gap-1.5 flex-1" dir="ltr">
              {(group.skills || []).map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 rounded-md bg-canvas border border-border-subtle text-xs font-mono-label text-text-secondary"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="px-4 py-3 border-t border-border-subtle bg-canvas/50 flex items-center justify-end gap-1">
              <button
                type="button"
                onClick={() => openEdit(group)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface border border-transparent hover:border-border-subtle transition-colors"
              >
                <Edit2 size={13} />
                <span>ویرایش</span>
              </button>
              <SafeDeleteButton onConfirm={() => handleDelete(group.id)} />
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'ویرایش دسته مهارت' : 'افزودن دسته مهارت جدید'}
        subtitle="عنوان فارسی/انگلیسی و لیست مهارت‌های این دسته را وارد کنید."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={fieldLabelCls}>عنوان دسته (فارسی)</label>
              <input
                className={fieldInputCls}
                value={form.title_fa}
                onChange={(e) => setForm({ ...form, title_fa: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>Group Title (EN)</label>
              <input
                dir="ltr"
                className={fieldInputCls}
                value={form.title_en}
                onChange={(e) => setForm({ ...form, title_en: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>آیکون</label>
              <select
                className={fieldInputCls}
                value={form.icon_key}
                onChange={(e) => setForm({ ...form, icon_key: e.target.value })}
              >
                <option value="brain">Brain (AI &amp; NLP)</option>
                <option value="database">Database (ML &amp; Data)</option>
                <option value="server">Server (Backend)</option>
                <option value="layout">Layout (Frontend)</option>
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

          <div>
            <label className={fieldLabelCls}>لیست مهارت‌ها (تایپ کن و Enter بزن)</label>
            <TagInput
              tags={form.skills}
              onChange={(skills) => setForm({ ...form, skills })}
              placeholder="PyTorch, FastAPI, React.js..."
            />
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
              <span>{saving ? 'در حال ذخیره...' : 'ذخیره'}</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
};

export default SkillsManager;
