import { useState, useEffect } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const inputCls =
  'w-full px-3 py-2 rounded-lg bg-canvas border border-border-subtle text-sm text-text-primary focus:outline-none focus:border-accent';

const ProfileManager = ({ data, onSaved }) => {
  const [form, setForm] = useState(data.profile);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  // Pillars state
  const [pillars, setPillars] = useState(data.pillars || []);
  const [newPillar, setNewPillar] = useState({
    title_en: '',
    title_fa: '',
    desc_en: '',
    desc_fa: '',
    icon_key: 'brain',
    sort_order: (data.pillars?.length || 0) + 1,
  });

  useEffect(() => {
    setForm(data.profile);
    setPillars(data.pillars || []);
  }, [data]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    setStatus('');

    const { error } = await supabase.from('site_profile').upsert({
      ...form,
      id: 1,
      updated_at: new Date().toISOString(),
    });

    setSaving(false);
    if (error) {
      setStatus(`خطا: ${error.message}`);
    } else {
      setStatus('اطلاعات پروفایل با موفقیت ذخیره شد.');
      onSaved();
    }
  };

  const handleAddPillar = async (e) => {
    e.preventDefault();
    if (!supabase || !newPillar.title_en.trim()) return;
    const { error } = await supabase.from('about_pillars').insert([newPillar]);
    if (!error) {
      setNewPillar({
        title_en: '',
        title_fa: '',
        desc_en: '',
        desc_fa: '',
        icon_key: 'brain',
        sort_order: pillars.length + 2,
      });
      onSaved();
    }
  };

  const handleDeletePillar = async (id) => {
    if (!supabase) return;
    await supabase.from('about_pillars').delete().eq('id', id);
    onSaved();
  };

  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="space-y-8">
      <form onSubmit={handleSaveProfile} className="matte-card p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border-subtle">
          <div>
            <h2 className="text-lg font-bold text-text-primary">پروفایل، درباره من و اطلاعات تماس</h2>
            <p className="text-xs text-text-secondary mt-0.5">
              ویرایش متن‌های صفحه اصلی در هر دو نسخه فارسی و انگلیسی
            </p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-text-primary text-canvas text-xs font-medium hover:bg-text-primary/90 disabled:opacity-50"
          >
            <Save size={14} />
            {saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
          </button>
        </div>

        {status && (
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-strong text-xs text-text-primary">
            {status}
          </div>
        )}

        {/* Hero fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">نام کامل (فارسی)</label>
            <input
              className={inputCls}
              value={form.full_name_fa || ''}
              onChange={(e) => updateField('full_name_fa', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">Full Name (EN)</label>
            <input
              dir="ltr"
              className={inputCls}
              value={form.full_name_en || ''}
              onChange={(e) => updateField('full_name_en', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">عنوان شغلی (فارسی)</label>
            <input
              className={inputCls}
              value={form.role_fa || ''}
              onChange={(e) => updateField('role_fa', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">Role Title (EN)</label>
            <input
              dir="ltr"
              className={inputCls}
              value={form.role_en || ''}
              onChange={(e) => updateField('role_en', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">وضعیت همکاری (فارسی)</label>
            <input
              className={inputCls}
              value={form.availability_fa || ''}
              onChange={(e) => updateField('availability_fa', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">Availability Badge (EN)</label>
            <input
              dir="ltr"
              className={inputCls}
              value={form.availability_en || ''}
              onChange={(e) => updateField('availability_en', e.target.value)}
            />
          </div>
        </div>

        {/* Bios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">معرفی کوتاه Hero (فارسی)</label>
            <textarea
              rows={3}
              className={inputCls}
              value={form.hero_bio_fa || ''}
              onChange={(e) => updateField('hero_bio_fa', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">Hero Bio (EN)</label>
            <textarea
              rows={3}
              dir="ltr"
              className={inputCls}
              value={form.hero_bio_en || ''}
              onChange={(e) => updateField('hero_bio_en', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">پاراگراف اول درباره من (فارسی)</label>
            <textarea
              rows={3}
              className={inputCls}
              value={form.about_p1_fa || ''}
              onChange={(e) => updateField('about_p1_fa', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">About Paragraph 1 (EN)</label>
            <textarea
              rows={3}
              dir="ltr"
              className={inputCls}
              value={form.about_p1_en || ''}
              onChange={(e) => updateField('about_p1_en', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">پاراگراف دوم درباره من (فارسی)</label>
            <textarea
              rows={3}
              className={inputCls}
              value={form.about_p2_fa || ''}
              onChange={(e) => updateField('about_p2_fa', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-secondary">About Paragraph 2 (EN)</label>
            <textarea
              rows={3}
              dir="ltr"
              className={inputCls}
              value={form.about_p2_en || ''}
              onChange={(e) => updateField('about_p2_en', e.target.value)}
            />
          </div>
        </div>

        {/* Contact */}
        <div className="pt-4 border-t border-border-subtle space-y-4">
          <h3 className="text-sm font-semibold text-text-primary">اطلاعات تماس و شبکه‌های اجتماعی</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-text-secondary">متن بخش تماس (فارسی)</label>
              <textarea
                rows={2}
                className={inputCls}
                value={form.contact_intro_fa || ''}
                onChange={(e) => updateField('contact_intro_fa', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-text-secondary">Contact Intro (EN)</label>
              <textarea
                rows={2}
                dir="ltr"
                className={inputCls}
                value={form.contact_intro_en || ''}
                onChange={(e) => updateField('contact_intro_en', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-text-secondary">ایمیل</label>
              <input
                dir="ltr"
                className={inputCls}
                value={form.email || ''}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-text-secondary">شماره تماس</label>
              <input
                dir="ltr"
                className={inputCls}
                value={form.phone || ''}
                onChange={(e) => updateField('phone', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-text-secondary">لینک LinkedIn</label>
              <input
                dir="ltr"
                className={inputCls}
                value={form.linkedin_url || ''}
                onChange={(e) => updateField('linkedin_url', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-text-secondary">لینک GitHub</label>
              <input
                dir="ltr"
                className={inputCls}
                value={form.github_url || ''}
                onChange={(e) => updateField('github_url', e.target.value)}
              />
            </div>
          </div>
        </div>
      </form>

      {/* About Pillars */}
      <div className="matte-card p-6 space-y-5">
        <h3 className="text-base font-bold text-text-primary">کارت‌های حوزه‌های تخصص (About Pillars)</h3>

        <div className="space-y-3">
          {pillars.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-lg bg-canvas border border-border-subtle flex items-start justify-between gap-4"
            >
              <div>
                <p className="text-sm font-semibold text-text-primary">
                  {p.title_fa} / <span className="font-mono-label text-xs">{p.title_en}</span>
                </p>
                <p className="text-xs text-text-secondary mt-1">{p.desc_fa}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDeletePillar(p.id)}
                className="p-1.5 rounded-md text-text-muted hover:text-red-600 hover:bg-surface transition-colors"
                title="حذف"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddPillar} className="pt-4 border-t border-border-subtle grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            placeholder="عنوان فارسی (مثلاً هوش مصنوعی مولد)"
            className={inputCls}
            value={newPillar.title_fa}
            onChange={(e) => setNewPillar({ ...newPillar, title_fa: e.target.value })}
            required
          />
          <input
            dir="ltr"
            placeholder="Title (EN)"
            className={inputCls}
            value={newPillar.title_en}
            onChange={(e) => setNewPillar({ ...newPillar, title_en: e.target.value })}
            required
          />
          <input
            placeholder="توضیح فارسی"
            className={inputCls}
            value={newPillar.desc_fa}
            onChange={(e) => setNewPillar({ ...newPillar, desc_fa: e.target.value })}
            required
          />
          <input
            dir="ltr"
            placeholder="Description (EN)"
            className={inputCls}
            value={newPillar.desc_en}
            onChange={(e) => setNewPillar({ ...newPillar, desc_en: e.target.value })}
            required
          />
          <select
            className={inputCls}
            value={newPillar.icon_key}
            onChange={(e) => setNewPillar({ ...newPillar, icon_key: e.target.value })}
          >
            <option value="brain">آیکون Brain (AI)</option>
            <option value="code">آیکون Code (CV/ML)</option>
            <option value="database">آیکون Database (Full-Stack)</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-surface-elevated border border-border-strong text-xs font-medium text-text-primary hover:bg-border-subtle transition-colors"
          >
            <Plus size={14} />
            افزودن کارت تخصص
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileManager;
