import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { fieldInputCls, fieldLabelCls } from './AdminUI';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'پنل مدیریت رزومه — ورود';
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate('/admin', { replace: true });
      }
    });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError('');

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);
    if (signInError) {
      setError('ایمیل یا رمز عبور نادرست است. لطفاً مجدداً بررسی کنید.');
      return;
    }

    navigate('/admin', { replace: true });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-canvas font-vazir flex flex-col justify-between px-6 py-10">
      {/* Top minimal bar */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between text-xs text-text-muted">
        <div className="flex items-center gap-2 text-text-primary font-semibold">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span>Resume CMS</span>
        </div>
        <span className="font-mono-label">Supabase Auth</span>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md mx-auto my-8">
        <div className="matte-card p-8 sm:p-9 space-y-6">
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-xl bg-canvas border border-border-subtle flex items-center justify-center text-accent">
              <Lock size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">ورود به پنل مدیریت</h1>
              <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                مدیریت یکپارچه پروژه‌ها، مهارت‌ها، سوابق و اطلاعات رزومه.
              </p>
            </div>
          </div>

          {!isSupabaseConfigured ? (
            <div className="p-4 rounded-xl bg-surface-elevated border border-border-strong text-sm text-text-secondary space-y-2">
              <div className="flex items-center gap-2 font-semibold text-text-primary">
                <AlertCircle size={16} className="text-sand shrink-0" />
                <span>اتصال Supabase تنظیم نشده است</span>
              </div>
              <p className="text-xs leading-relaxed">
                متغیرهای <code className="font-mono-label">VITE_SUPABASE_URL</code> و{' '}
                <code className="font-mono-label">VITE_SUPABASE_ANON_KEY</code> را در فایل{' '}
                <code className="font-mono-label">.env</code> تنظیم کنید.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-400/40 text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className={fieldLabelCls}>ایمیل ادمین</label>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className={fieldInputCls}
                />
              </div>

              <div>
                <label className={fieldLabelCls}>رمز عبور</label>
                <input
                  type="password"
                  required
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={fieldInputCls}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 mt-2 rounded-lg bg-text-primary text-canvas text-sm font-medium hover:bg-text-primary/90 transition-colors disabled:opacity-50"
              >
                {loading ? 'در حال بررسی اعتبار...' : 'ورود به داشبورد'}
              </button>
            </form>
          )}

          <div className="pt-4 border-t border-border-subtle flex items-center justify-between text-xs text-text-muted">
            <Link
              to="/fa"
              className="inline-flex items-center gap-1.5 hover:text-text-primary transition-colors"
            >
              <ArrowRight size={14} />
              <span>مشاهده رزومه فارسی</span>
            </Link>
            <Link to="/" className="hover:text-text-primary transition-colors font-mono-label">
              EN Site
            </Link>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="max-w-md w-full mx-auto flex items-center justify-center gap-2 text-[11px] text-text-muted">
        <ShieldCheck size={14} className="text-sage" />
        <span>محافظت‌شده با Row Level Security</span>
      </div>
    </div>
  );
};

export default AdminLogin;
