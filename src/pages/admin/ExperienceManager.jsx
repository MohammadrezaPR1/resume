import { useState } from 'react';
import { Plus, Edit2, Save, Briefcase, GraduationCap } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import {
  AdminModal,
  LangModeSwitch,
  SafeDeleteButton,
  fieldInputCls,
  fieldLabelCls,
} from './AdminUI';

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

const ExperienceManager = ({ data, onSaved, notify }) => {
  const [subTab, setSubTab] = useState('work');
  const [langMode, setLangMode] = useState('both');

  // Experience modal
  const [expModalOpen, setExpModalOpen] = useState(false);
  const [expForm, setExpForm] = useState(emptyExp);
  const [editingExpId, setEditingExpId] = useState(null);
  const [savingExp, setSavingExp] = useState(false);

  // Education modal
  const [eduModalOpen, setEduModalOpen] = useState(false);
  const [eduForm, setEduForm] = useState(emptyEdu);
  const [editingEduId, setEditingEduId] = useState(null);
  const [savingEdu, setSavingEdu] = useState(false);

  const openCreateExp = () => {
    setEditingExpId(null);
    setExpForm({ ...emptyExp, sort_order: (data.experiences?.length || 0) + 1 });
    setExpModalOpen(true);
  };

  const openEditExp = (exp) => {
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
    setExpModalOpen(true);
  };

  const handleSaveExp = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSavingExp(true);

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

    const res = editingExpId
      ? await supabase.from('experiences').update(payload).eq('id', editingExpId)
      : await supabase.from('experiences').insert([payload]);

    setSavingExp(false);
    if (res.error) {
      notify(`خطا: ${res.error.message}`, 'error');
      return;
    }

    setExpModalOpen(false);
    notify(editingExpId ? 'سابقه شغلی ویرایش شد.' : 'سابقه شغلی جدید اضافه شد.');
    onSaved();
  };

  const handleDeleteExp = async (id) => {
    if (!supabase) return;
    const { error } = await supabase.from('experiences').delete().eq('id', id);
    if (error) {
      notify(`خطا در حذف: ${error.message}`, 'error');
      return;
    }
    notify('سابقه شغلی حذف شد.');
    onSaved();
  };

  const openCreateEdu = () => {
    setEditingEduId(null);
    setEduForm({ ...emptyEdu, sort_order: (data.education?.length || 0) + 1 });
    setEduModalOpen(true);
  };

  const openEditEdu = (edu) => {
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
    setEduModalOpen(true);
  };

  const handleSaveEdu = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSavingEdu(true);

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

    const res = editingEduId
      ? await supabase.from('education').update(payload).eq('id', editingEduId)
      : await supabase.from('education').insert([payload]);

    setSavingEdu(false);
    if (res.error) {
      notify(`خطا: ${res.error.message}`, 'error');
      return;
    }

    setEduModalOpen(false);
    notify(editingEduId ? 'سابقه تحصیلی ویرایش شد.' : 'سابقه تحصیلی جدید اضافه شد.');
    onSaved();
  };

  const handleDeleteEdu = async (id) => {
    if (!supabase) return;
    const { error } = await supabase.from('education').delete().eq('id', id);
    if (error) {
      notify(`خطا در حذف: ${error.message}`, 'error');
      return;
    }
    notify('سابقه تحصیلی حذف شد.');
    onSaved();
  };

  const showFa = langMode === 'both' || langMode === 'fa';
  const showEn = langMode === 'both' || langMode === 'en';

  return (
    <div className="space-y-5">
      {/* Sub-tabs Toolbar */}
      <div className="matte-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-lg bg-canvas border border-border-subtle">
          <button
            type="button"
            onClick={() => setSubTab('work')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
              subTab === 'work'
                ? 'bg-surface text-text-primary border border-border-strong'
                : 'text-text-secondary hover:text-text-primary border border-transparent'
            }`}
          >
            <Briefcase size={14} />
            <span>سوابق شغلی ({data.experiences?.length || 0})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('edu')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
              subTab === 'edu'
                ? 'bg-surface text-text-primary border border-border-strong'
                : 'text-text-secondary hover:text-text-primary border border-transparent'
            }`}
          >
            <GraduationCap size={14} />
            <span>سوابق تحصیلی ({data.education?.length || 0})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={subTab === 'work' ? openCreateExp : openCreateEdu}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-text-primary text-canvas text-xs sm:text-sm font-medium hover:bg-text-primary/90"
        >
          <Plus size={15} />
          <span>{subTab === 'work' ? 'سابقه شغلی جدید' : 'مدرک تحصیلی جدید'}</span>
        </button>
      </div>

      {/* Work Experiences List */}
      {subTab === 'work' && (
        <div className="space-y-4">
          {(data.experiences || []).map((exp) => (
            <div key={exp.id} className="matte-card matte-card-hover overflow-hidden">
              <div className="p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-text-primary">{exp.role_fa}</h3>
                    <p className="text-sm text-accent font-medium mt-0.5">{exp.company_fa}</p>
                  </div>
                  <span
                    dir="ltr"
                    className="px-2.5 py-1 rounded-md bg-canvas border border-border-subtle text-xs font-mono-label text-text-secondary"
                  >
                    {exp.period}
                  </span>
                </div>

                {Array.isArray(exp.bullets_fa) && exp.bullets_fa.length > 0 && (
                  <ul className="space-y-1.5 text-xs sm:text-sm text-text-secondary">
                    {exp.bullets_fa.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>
                          {b.label && <strong className="text-text-primary">{b.label}: </strong>}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="px-4 py-3 border-t border-border-subtle bg-canvas/50 flex items-center justify-end gap-1">
                <button
                  type="button"
                  onClick={() => openEditExp(exp)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface border border-transparent hover:border-border-subtle"
                >
                  <Edit2 size={13} />
                  <span>ویرایش</span>
                </button>
                <SafeDeleteButton onConfirm={() => handleDeleteExp(exp.id)} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Education List */}
      {subTab === 'edu' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(data.education || []).map((edu) => (
            <div key={edu.id} className="matte-card matte-card-hover flex flex-col">
              <div className="p-5 flex-1 space-y-2">
                {edu.period && (
                  <span dir="ltr" className="inline-block text-xs font-mono-label text-accent">
                    {edu.period}
                  </span>
                )}
                <h3 className="text-base font-bold text-text-primary">{edu.degree_fa}</h3>
                <p className="text-sm text-text-secondary">{edu.institution_fa}</p>
                {edu.details_fa && (
                  <p className="text-xs text-text-muted pt-1 leading-relaxed">{edu.details_fa}</p>
                )}
              </div>
              <div className="px-4 py-3 border-t border-border-subtle bg-canvas/50 flex items-center justify-end gap-1">
                <button
                  type="button"
                  onClick={() => openEditEdu(edu)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface border border-transparent hover:border-border-subtle"
                >
                  <Edit2 size={13} />
                  <span>ویرایش</span>
                </button>
                <SafeDeleteButton onConfirm={() => handleDeleteEdu(edu.id)} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Experience Modal */}
      <AdminModal
        open={expModalOpen}
        onClose={() => setExpModalOpen(false)}
        title={editingExpId ? 'ویرایش سابقه شغلی' : 'افزودن سابقه شغلی جدید'}
        subtitle="جزئیات سمت، شرکت و مسئولیت‌های کلیدی را به فارسی و انگلیسی وارد کنید."
      >
        <form onSubmit={handleSaveExp} className="space-y-4">
          <LangModeSwitch value={langMode} onChange={setLangMode} />

          <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
            {showFa && (
              <div>
                <label className={fieldLabelCls}>سمت شغلی (فارسی)</label>
                <input
                  className={fieldInputCls}
                  value={expForm.role_fa}
                  onChange={(e) => setExpForm({ ...expForm, role_fa: e.target.value })}
                  required
                />
              </div>
            )}
            {showEn && (
              <div>
                <label className={fieldLabelCls}>Role (EN)</label>
                <input
                  dir="ltr"
                  className={fieldInputCls}
                  value={expForm.role_en}
                  onChange={(e) => setExpForm({ ...expForm, role_en: e.target.value })}
                  required
                />
              </div>
            )}
            {showFa && (
              <div>
                <label className={fieldLabelCls}>نام شرکت (فارسی)</label>
                <input
                  className={fieldInputCls}
                  value={expForm.company_fa}
                  onChange={(e) => setExpForm({ ...expForm, company_fa: e.target.value })}
                  required
                />
              </div>
            )}
            {showEn && (
              <div>
                <label className={fieldLabelCls}>Company (EN)</label>
                <input
                  dir="ltr"
                  className={fieldInputCls}
                  value={expForm.company_en}
                  onChange={(e) => setExpForm({ ...expForm, company_en: e.target.value })}
                  required
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={fieldLabelCls}>بازه زمانی (مثلاً Oct 2025 – Present)</label>
              <input
                dir="ltr"
                className={fieldInputCls}
                value={expForm.period}
                onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>ترتیب نمایش</label>
              <input
                type="number"
                className={fieldInputCls}
                value={expForm.sort_order}
                onChange={(e) => setExpForm({ ...expForm, sort_order: e.target.value })}
              />
            </div>
          </div>

          <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
            {showFa && (
              <div>
                <label className={fieldLabelCls}>مسئولیت‌ها (فارسی — هر خط: «عنوان: توضیح»)</label>
                <textarea
                  rows={4}
                  className={fieldInputCls}
                  value={expForm.bullets_fa_text}
                  onChange={(e) => setExpForm({ ...expForm, bullets_fa_text: e.target.value })}
                />
              </div>
            )}
            {showEn && (
              <div>
                <label className={fieldLabelCls}>Bullets (EN — one per line: &quot;Label: Text&quot;)</label>
                <textarea
                  rows={4}
                  dir="ltr"
                  className={fieldInputCls}
                  value={expForm.bullets_en_text}
                  onChange={(e) => setExpForm({ ...expForm, bullets_en_text: e.target.value })}
                />
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-border-subtle flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setExpModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={savingExp}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90 disabled:opacity-50"
            >
              <Save size={14} />
              <span>{savingExp ? 'در حال ذخیره...' : 'ذخیره'}</span>
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Education Modal */}
      <AdminModal
        open={eduModalOpen}
        onClose={() => setEduModalOpen(false)}
        title={editingEduId ? 'ویرایش سابقه تحصیلی' : 'افزودن مدرک تحصیلی'}
      >
        <form onSubmit={handleSaveEdu} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={fieldLabelCls}>مقطع و رشته (فارسی)</label>
              <input
                className={fieldInputCls}
                value={eduForm.degree_fa}
                onChange={(e) => setEduForm({ ...eduForm, degree_fa: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>Degree (EN)</label>
              <input
                dir="ltr"
                className={fieldInputCls}
                value={eduForm.degree_en}
                onChange={(e) => setEduForm({ ...eduForm, degree_en: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>دانشگاه / مدرسه (فارسی)</label>
              <input
                className={fieldInputCls}
                value={eduForm.institution_fa}
                onChange={(e) => setEduForm({ ...eduForm, institution_fa: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>Institution (EN)</label>
              <input
                dir="ltr"
                className={fieldInputCls}
                value={eduForm.institution_en}
                onChange={(e) => setEduForm({ ...eduForm, institution_en: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>توضیحات / دروس اصلی (فارسی)</label>
              <input
                className={fieldInputCls}
                value={eduForm.details_fa}
                onChange={(e) => setEduForm({ ...eduForm, details_fa: e.target.value })}
              />
            </div>
            <div>
              <label className={fieldLabelCls}>Details / Coursework (EN)</label>
              <input
                dir="ltr"
                className={fieldInputCls}
                value={eduForm.details_en}
                onChange={(e) => setEduForm({ ...eduForm, details_en: e.target.value })}
              />
            </div>
            <div>
              <label className={fieldLabelCls}>بازه زمانی (مثلاً 2021 — 2025)</label>
              <input
                dir="ltr"
                className={fieldInputCls}
                value={eduForm.period}
                onChange={(e) => setEduForm({ ...eduForm, period: e.target.value })}
              />
            </div>
            <div>
              <label className={fieldLabelCls}>ترتیب نمایش</label>
              <input
                type="number"
                className={fieldInputCls}
                value={eduForm.sort_order}
                onChange={(e) => setEduForm({ ...eduForm, sort_order: e.target.value })}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-border-subtle flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEduModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={savingEdu}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90 disabled:opacity-50"
            >
              <Save size={14} />
              <span>{savingEdu ? 'در حال ذخیره...' : 'ذخیره'}</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
};

export default ExperienceManager;
