import { useState } from 'react';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const inputCls =
  'w-full px-3 py-2 rounded-lg bg-canvas border border-border-subtle text-sm text-text-primary focus:outline-none focus:border-accent';

const emptyExp = {
  role_en: '',
  role_fa: '',
  company_en: '',
  company_fa: '',
  period: '',
  bullets_en_text: '',
  bullets_fa_text: '',
  sort_order: 1,
};

const emptyEdu = {
  period: '',
  degree_en: '',
  degree_fa: '',
  institution_en: '',
  institution_fa: '',
  details_en: '',
  details_fa: '',
  sort_order: 1,
};

function parseBullets(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(':');
      if (idx > 0) {
        return { label: line.slice(0, idx).trim(), text: line.slice(idx + 1).trim() };
      }
      return { label: '', text: line };
    });
}

function formatBullets(arr) {
  if (!Array.isArray(arr)) return '';
  return arr.map((b) => (b.label ? `${b.label}: ${b.text}` : b.text)).join('\n');
}

const ExperienceManager = ({ data, onSaved }) => {
  const [expForm, setExpForm] = useState(emptyExp);
  const [editingExpId, setEditingExpId] = useState(null);

  const [eduForm, setEduForm] = useState(emptyEdu);
  const [editingEduId, setEditingEduId] = useState(null);

  const handleSaveExp = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    const payload = {
      role_en: expForm.role_en,
      role_fa: expForm.role_fa,
      company_en: expForm.company_en,
      company_fa: expForm.company_fa,
      period: expForm.period,
      bullets_en: parseBullets(expForm.bullets_en_text),
      bullets_fa: parseBullets(expForm.bullets_fa_text),
      sort_order: Number(expForm.sort_order) || 1,
    };

    if (editingExpId) {
      await supabase.from('experiences').update(payload).eq('id', editingExpId);
    } else {
      await supabase.from('experiences').insert([payload]);
    }

    setExpForm(emptyExp);
    setEditingExpId(null);
    onSaved();
  };

  const handleEditExp = (exp) => {
    setEditingExpId(exp.id);
    setExpForm({
      role_en: exp.role_en || '',
      role_fa: exp.role_fa || '',
      company_en: exp.company_en || '',
      company_fa: exp.company_fa || '',
      period: exp.period || '',
      bullets_en_text: formatBullets(exp.bullets_en),
      bullets_fa_text: formatBullets(exp.bullets_fa),
      sort_order: exp.sort_order || 1,
    });
  };

  const handleDeleteExp = async (id) => {
    if (!supabase) return;
    await supabase.from('experiences').delete().eq('id', id);
    onSaved();
  };

  const handleSaveEdu = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    const payload = {
      period: eduForm.period,
      degree_en: eduForm.degree_en,
      degree_fa: eduForm.degree_fa,
      institution_en: eduForm.institution_en,
      institution_fa: eduForm.institution_fa,
      details_en: eduForm.details_en,
      details_fa: eduForm.details_fa,
      sort_order: Number(eduForm.sort_order) || 1,
    };

    if (editingEduId) {
      await supabase.from('education').update(payload).eq('id', editingEduId);
    } else {
      await supabase.from('education').insert([payload]);
    }

    setEduForm(emptyEdu);
    setEditingEduId(null);
    onSaved();
  };

  const handleEditEdu = (edu) => {
    setEditingEduId(edu.id);
    setEduForm({
      period: edu.period || '',
      degree_en: edu.degree_en || '',
      degree_fa: edu.degree_fa || '',
      institution_en: edu.institution_en || '',
      institution_fa: edu.institution_fa || '',
      details_en: edu.details_en || '',
      details_fa: edu.details_fa || '',
      sort_order: edu.sort_order || 1,
    });
  };

  const handleDeleteEdu = async (id) => {
    if (!supabase) return;
    await supabase.from('education').delete().eq('id', id);
    onSaved();
  };

  return (
    <div className="space-y-8">
      {/* Experiences Section */}
      <div className="matte-card p-6 space-y-6">
        <h2 className="text-lg font-bold text-text-primary">مدیریت سوابق شغلی</h2>

        <div className="space-y-3">
          {(data.experiences || []).map((exp) => (
            <div
              key={exp.id}
              className="p-4 rounded-lg bg-canvas border border-border-subtle flex items-start justify-between gap-4"
            >
              <div>
                <p className="text-sm font-semibold text-text-primary">
                  {exp.role_fa} — <span className="text-accent">{exp.company_fa}</span>
                </p>
                <p className="text-xs text-text-muted font-mono-label mt-1" dir="ltr">
                  {exp.period}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleEditExp(exp)}
                  className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-surface"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteExp(exp.id)}
                  className="p-1.5 rounded-md text-text-muted hover:text-red-600 hover:bg-surface"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSaveExp} className="pt-5 border-t border-border-subtle space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-text-primary">
              {editingExpId ? 'ویرایش سابقه شغلی' : 'افزودن سابقه شغلی جدید'}
            </h3>
            {editingExpId && (
              <button
                type="button"
                onClick={() => {
                  setEditingExpId(null);
                  setExpForm(emptyExp);
                }}
                className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-primary"
              >
                <X size={14} /> انصراف
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              placeholder="سمت شغلی (فارسی)"
              className={inputCls}
              value={expForm.role_fa}
              onChange={(e) => setExpForm({ ...expForm, role_fa: e.target.value })}
              required
            />
            <input
              dir="ltr"
              placeholder="Role (EN)"
              className={inputCls}
              value={expForm.role_en}
              onChange={(e) => setExpForm({ ...expForm, role_en: e.target.value })}
              required
            />
            <input
              placeholder="نام شرکت (فارسی)"
              className={inputCls}
              value={expForm.company_fa}
              onChange={(e) => setExpForm({ ...expForm, company_fa: e.target.value })}
              required
            />
            <input
              dir="ltr"
              placeholder="Company (EN)"
              className={inputCls}
              value={expForm.company_en}
              onChange={(e) => setExpForm({ ...expForm, company_en: e.target.value })}
              required
            />
            <input
              dir="ltr"
              placeholder="Period (e.g. Oct 2025 – Present)"
              className={inputCls}
              value={expForm.period}
              onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="ترتیب نمایش"
              className={inputCls}
              value={expForm.sort_order}
              onChange={(e) => setExpForm({ ...expForm, sort_order: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-text-muted">
                مسئولیت‌ها (فارسی — هر خط یک مورد با فرمت «عنوان: توضیح»)
              </label>
              <textarea
                rows={4}
                className={inputCls}
                value={expForm.bullets_fa_text}
                onChange={(e) => setExpForm({ ...expForm, bullets_fa_text: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-text-muted">
                Bullets (EN — one per line, &quot;Label: Description&quot;)
              </label>
              <textarea
                rows={4}
                dir="ltr"
                className={inputCls}
                value={expForm.bullets_en_text}
                onChange={(e) => setExpForm({ ...expForm, bullets_en_text: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90"
          >
            {editingExpId ? <Save size={14} /> : <Plus size={14} />}
            {editingExpId ? 'ذخیره ویرایش' : 'افزودن سابقه شغلی'}
          </button>
        </form>
      </div>

      {/* Education Section */}
      <div className="matte-card p-6 space-y-6">
        <h2 className="text-lg font-bold text-text-primary">مدیریت سوابق تحصیلی</h2>

        <div className="space-y-3">
          {(data.education || []).map((edu) => (
            <div
              key={edu.id}
              className="p-4 rounded-lg bg-canvas border border-border-subtle flex items-start justify-between gap-4"
            >
              <div>
                <p className="text-sm font-semibold text-text-primary">{edu.degree_fa}</p>
                <p className="text-xs text-text-secondary mt-0.5">{edu.institution_fa}</p>
                {edu.period && (
                  <p className="text-xs text-text-muted font-mono-label mt-1" dir="ltr">
                    {edu.period}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleEditEdu(edu)}
                  className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-surface"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteEdu(edu.id)}
                  className="p-1.5 rounded-md text-text-muted hover:text-red-600 hover:bg-surface"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSaveEdu} className="pt-5 border-t border-border-subtle space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-text-primary">
              {editingEduId ? 'ویرایش سابقه تحصیلی' : 'افزودن سابقه تحصیلی'}
            </h3>
            {editingEduId && (
              <button
                type="button"
                onClick={() => {
                  setEditingEduId(null);
                  setEduForm(emptyEdu);
                }}
                className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-primary"
              >
                <X size={14} /> انصراف
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              placeholder="مقطع و رشته (فارسی)"
              className={inputCls}
              value={eduForm.degree_fa}
              onChange={(e) => setEduForm({ ...eduForm, degree_fa: e.target.value })}
              required
            />
            <input
              dir="ltr"
              placeholder="Degree (EN)"
              className={inputCls}
              value={eduForm.degree_en}
              onChange={(e) => setEduForm({ ...eduForm, degree_en: e.target.value })}
              required
            />
            <input
              placeholder="دانشگاه / مدرسه (فارسی)"
              className={inputCls}
              value={eduForm.institution_fa}
              onChange={(e) => setEduForm({ ...eduForm, institution_fa: e.target.value })}
              required
            />
            <input
              dir="ltr"
              placeholder="Institution (EN)"
              className={inputCls}
              value={eduForm.institution_en}
              onChange={(e) => setEduForm({ ...eduForm, institution_en: e.target.value })}
              required
            />
            <input
              placeholder="توضیحات / دروس اصلی (فارسی)"
              className={inputCls}
              value={eduForm.details_fa}
              onChange={(e) => setEduForm({ ...eduForm, details_fa: e.target.value })}
            />
            <input
              dir="ltr"
              placeholder="Coursework / Details (EN)"
              className={inputCls}
              value={eduForm.details_en}
              onChange={(e) => setEduForm({ ...eduForm, details_en: e.target.value })}
            />
            <input
              dir="ltr"
              placeholder="Period (e.g. 2021 — 2025)"
              className={inputCls}
              value={eduForm.period}
              onChange={(e) => setEduForm({ ...eduForm, period: e.target.value })}
            />
            <input
              type="number"
              placeholder="ترتیب نمایش"
              className={inputCls}
              value={eduForm.sort_order}
              onChange={(e) => setEduForm({ ...eduForm, sort_order: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90"
          >
            {editingEduId ? <Save size={14} /> : <Plus size={14} />}
            {editingEduId ? 'ذخیره ویرایش' : 'افزودن سابقه تحصیلی'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExperienceManager;
