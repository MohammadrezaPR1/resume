import { useState, useEffect } from 'react';
import { Save, Plus, User, FileText, Mail } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import {
  LangModeSwitch,
  SafeDeleteButton,
  AdminModal,
  fieldInputCls,
  fieldLabelCls,
} from './AdminUI';

const ProfileManager = ({ data, onSaved, notify }) => {
  const [subTab, setSubTab] = useState('hero');
  const [langMode, setLangMode] = useState('both');
  const [form, setForm] = useState(data.profile);
  const [saving, setSaving] = useState(false);

  // Pillars modal
  const [pillarModalOpen, setPillarModalOpen] = useState(false);
  const [newPillar, setNewPillar] = useState({
    title_en: '',
    title_fa: '',
    desc_en: '',
    desc_fa: '',
    icon_key: 'brain',
    sort_order: 1,
  });

  useEffect(() => {
    setForm(data.profile);
  }, [data.profile]);

  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);

    const { error } = await supabase.from('site_profile').upsert({
      ...form,
      id: 1,
      updated_at: new Date().toISOString(),
    });

    setSaving(false);
    if (error) {
      notify(`خطا در ذخیره پروفایل: ${error.message}`, 'error');
    } else {
      notify('تغییرات پروفایل با موفقیت ذخیره شد.');
      onSaved();
    }
  };

  const handleAddPillar = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    const { error } = await supabase.from('about_pillars').insert([newPillar]);
    if (error) {
      notify(`خطا: ${error.message}`, 'error');
      return;
    }
    setPillarModalOpen(false);
    setNewPillar({
      title_en: '',
      title_fa: '',
      desc_en: '',
      desc_fa: '',
      icon_key: 'brain',
      sort_order: (data.pillars?.length || 0) + 2,
    });
    notify('کارت تخصص جدید اضافه شد.');
    onSaved();
  };

  const handleDeletePillar = async (id) => {
    if (!supabase) return;
    const { error } = await supabase.from('about_pillars').delete().eq('id', id);
    if (error) {
      notify(`خطا در حذف: ${error.message}`, 'error');
      return;
    }
    notify('کارت تخصص حذف شد.');
    onSaved();
  };

  const showFa = langMode === 'both' || langMode === 'fa';
  const showEn = langMode === 'both' || langMode === 'en';

  return (
    <div className="space-y-5">
      {/* Sub-tabs & Language Switch Toolbar */}
      <div className="matte-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-lg bg-canvas border border-border-subtle flex-wrap">
          {[
            { id: 'hero', label: 'بخش Hero', icon: User },
            { id: 'about', label: 'درباره من و تخصص‌ها', icon: FileText },
            { id: 'contact', label: 'اطلاعات تماس', icon: Mail },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  subTab === tab.id
                    ? 'bg-surface text-text-primary border border-border-strong'
                    : 'text-text-secondary hover:text-text-primary border border-transparent'
                }`}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <LangModeSwitch value={langMode} onChange={setLangMode} />
      </div>

      {/* Main Profile Form */}
      <form onSubmit={handleSaveProfile} className="matte-card p-6 space-y-6">
        {subTab === 'hero' && (
          <div className="space-y-5">
            <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
              {showFa && (
                <div>
                  <label className={fieldLabelCls}>نام کامل (فارسی)</label>
                  <input
                    className={fieldInputCls}
                    value={form.full_name_fa || ''}
                    onChange={(e) => updateField('full_name_fa', e.target.value)}
                  />
                </div>
              )}
              {showEn && (
                <div>
                  <label className={fieldLabelCls}>Full Name (EN)</label>
                  <input
                    dir="ltr"
                    className={fieldInputCls}
                    value={form.full_name_en || ''}
                    onChange={(e) => updateField('full_name_en', e.target.value)}
                  />
                </div>
              )}
              {showFa && (
                <div>
                  <label className={fieldLabelCls}>عنوان شغلی (فارسی)</label>
                  <input
                    className={fieldInputCls}
                    value={form.role_fa || ''}
                    onChange={(e) => updateField('role_fa', e.target.value)}
                  />
                </div>
              )}
              {showEn && (
                <div>
                  <label className={fieldLabelCls}>Role Title (EN)</label>
                  <input
                    dir="ltr"
                    className={fieldInputCls}
                    value={form.role_en || ''}
                    onChange={(e) => updateField('role_en', e.target.value)}
                  />
                </div>
              )}
              {showFa && (
                <div>
                  <label className={fieldLabelCls}>وضعیت همکاری (فارسی)</label>
                  <input
                    className={fieldInputCls}
                    value={form.availability_fa || ''}
                    onChange={(e) => updateField('availability_fa', e.target.value)}
                  />
                </div>
              )}
              {showEn && (
                <div>
                  <label className={fieldLabelCls}>Availability Badge (EN)</label>
                  <input
                    dir="ltr"
                    className={fieldInputCls}
                    value={form.availability_en || ''}
                    onChange={(e) => updateField('availability_en', e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
              {showFa && (
                <div>
                  <label className={fieldLabelCls}>معرفی کوتاه Hero (فارسی)</label>
                  <textarea
                    rows={3}
                    className={fieldInputCls}
                    value={form.hero_bio_fa || ''}
                    onChange={(e) => updateField('hero_bio_fa', e.target.value)}
                  />
                </div>
              )}
              {showEn && (
                <div>
                  <label className={fieldLabelCls}>Hero Bio (EN)</label>
                  <textarea
                    rows={3}
                    dir="ltr"
                    className={fieldInputCls}
                    value={form.hero_bio_en || ''}
                    onChange={(e) => updateField('hero_bio_en', e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {subTab === 'about' && (
          <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
            {showFa && (
              <div>
                <label className={fieldLabelCls}>پاراگراف اول درباره من (فارسی)</label>
                <textarea
                  rows={4}
                  className={fieldInputCls}
                  value={form.about_p1_fa || ''}
                  onChange={(e) => updateField('about_p1_fa', e.target.value)}
                />
              </div>
            )}
            {showEn && (
              <div>
                <label className={fieldLabelCls}>About Paragraph 1 (EN)</label>
                <textarea
                  rows={4}
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.about_p1_en || ''}
                  onChange={(e) => updateField('about_p1_en', e.target.value)}
                />
              </div>
            )}
            {showFa && (
              <div>
                <label className={fieldLabelCls}>پاراگراف دوم درباره من (فارسی)</label>
                <textarea
                  rows={4}
                  className={fieldInputCls}
                  value={form.about_p2_fa || ''}
                  onChange={(e) => updateField('about_p2_fa', e.target.value)}
                />
              </div>
            )}
            {showEn && (
              <div>
                <label className={fieldLabelCls}>About Paragraph 2 (EN)</label>
                <textarea
                  rows={4}
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.about_p2_en || ''}
                  onChange={(e) => updateField('about_p2_en', e.target.value)}
                />
              </div>
            )}
          </div>
        )}

        {subTab === 'contact' && (
          <div className="space-y-5">
            <div className={`grid grid-cols-1 ${langMode === 'both' ? 'md:grid-cols-2' : ''} gap-4`}>
              {showFa && (
                <div>
                  <label className={fieldLabelCls}>متن بخش تماس (فارسی)</label>
                  <textarea
                    rows={2}
                    className={fieldInputCls}
                    value={form.contact_intro_fa || ''}
                    onChange={(e) => updateField('contact_intro_fa', e.target.value)}
                  />
                </div>
              )}
              {showEn && (
                <div>
                  <label className={fieldLabelCls}>Contact Intro (EN)</label>
                  <textarea
                    rows={2}
                    dir="ltr"
                    className={fieldInputCls}
                    value={form.contact_intro_en || ''}
                    onChange={(e) => updateField('contact_intro_en', e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={fieldLabelCls}>ایمیل</label>
                <input
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.email || ''}
                  onChange={(e) => updateField('email', e.target.value)}
                />
              </div>
              <div>
                <label className={fieldLabelCls}>شماره تماس</label>
                <input
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.phone || ''}
                  onChange={(e) => updateField('phone', e.target.value)}
                />
              </div>
              <div>
                <label className={fieldLabelCls}>لینک LinkedIn</label>
                <input
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.linkedin_url || ''}
                  onChange={(e) => updateField('linkedin_url', e.target.value)}
                />
              </div>
              <div>
                <label className={fieldLabelCls}>لینک GitHub</label>
                <input
                  dir="ltr"
                  className={fieldInputCls}
                  value={form.github_url || ''}
                  onChange={(e) => updateField('github_url', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-border-subtle flex items-center justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-text-primary text-canvas text-xs sm:text-sm font-medium hover:bg-text-primary/90 disabled:opacity-50"
          >
            <Save size={15} />
            <span>{saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</span>
          </button>
        </div>
      </form>

      {/* About Pillars Card (only shown inside About sub-tab) */}
      {subTab === 'about' && (
        <div className="matte-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-text-primary">کارت‌های حوزه‌های تخصص</h3>
              <p className="text-xs text-text-secondary mt-0.5">
                کارت‌های زیر متن «درباره من» در صفحه اصلی
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setNewPillar({
                  title_en: '',
                  title_fa: '',
                  desc_en: '',
                  desc_fa: '',
                  icon_key: 'brain',
                  sort_order: (data.pillars?.length || 0) + 1,
                });
                setPillarModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-elevated border border-border-strong text-xs font-medium text-text-primary hover:bg-border-subtle"
            >
              <Plus size={14} />
              <span>کارت جدید</span>
            </button>
          </div>

          <div className="space-y-3">
            {(data.pillars || []).map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-xl bg-canvas border border-border-subtle flex items-start justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    {p.title_fa}{' '}
                    <span className="text-xs font-mono-label text-text-muted">({p.title_en})</span>
                  </p>
                  <p className="text-xs text-text-secondary mt-1 leading-relaxed">{p.desc_fa}</p>
                </div>
                <SafeDeleteButton onConfirm={() => handleDeletePillar(p.id)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Pillar Modal */}
      <AdminModal
        open={pillarModalOpen}
        onClose={() => setPillarModalOpen(false)}
        title="افزودن کارت حوزه تخصص"
      >
        <form onSubmit={handleAddPillar} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={fieldLabelCls}>عنوان (فارسی)</label>
              <input
                className={fieldInputCls}
                value={newPillar.title_fa}
                onChange={(e) => setNewPillar({ ...newPillar, title_fa: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>Title (EN)</label>
              <input
                dir="ltr"
                className={fieldInputCls}
                value={newPillar.title_en}
                onChange={(e) => setNewPillar({ ...newPillar, title_en: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>توضیح (فارسی)</label>
              <textarea
                rows={2}
                className={fieldInputCls}
                value={newPillar.desc_fa}
                onChange={(e) => setNewPillar({ ...newPillar, desc_fa: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>Description (EN)</label>
              <textarea
                rows={2}
                dir="ltr"
                className={fieldInputCls}
                value={newPillar.desc_en}
                onChange={(e) => setNewPillar({ ...newPillar, desc_en: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={fieldLabelCls}>آیکون</label>
              <select
                className={fieldInputCls}
                value={newPillar.icon_key}
                onChange={(e) => setNewPillar({ ...newPillar, icon_key: e.target.value })}
              >
                <option value="brain">Brain (AI)</option>
                <option value="code">Code (CV/ML)</option>
                <option value="database">Database (Full-Stack)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-border-subtle flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setPillarModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90"
            >
              <Plus size={14} />
              <span>افزودن</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
};

export default ProfileManager;
