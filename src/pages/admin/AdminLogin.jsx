import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'پنل مدیریت — ورود';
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
      setError('ایمیل یا رمز عبور نادرست است.');
      return;
    }

    navigate('/admin', { replace: true });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-canvas font-vazir flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md matte-card p-8 space-y-6">
        <div className="space-y-2">
          <div className="w-10 h-10 rounded-lg bg-canvas border border-border-subtle flex items-center justify-center text-accent">
            <Lock size={18} />
          </div>
          <h1 className="text-2xl font-bold text-text-primary">ورود به پنل ادمین</h1>
          <p className="text-sm text-text-secondary">
            برای مدیریت پروژه‌ها، مهارت‌ها و اطلاعات رزومه وارد شوید.
          </p>
        </div>

        {!isSupabaseConfigured ? (
          <div className="p-4 rounded-lg bg-surface-elevated border border-border-strong text-sm text-text-secondary space-y-2">
            <div className="flex items-center gap-2 font-semibold text-text-primary">
              <AlertCircle size={16} className="text-sand shrink-0" />
              <span>Supabase هنوز متصل نشده است</span>
            </div>
            <p className="leading-relaxed">
              فایل <code className="font-mono-label text-xs">.env</code> را با مقادیر{' '}
              <code className="font-mono-label text-xs">VITE_SUPABASE_URL</code> و{' '}
              <code className="font-mono-label text-xs">VITE_SUPABASE_ANON_KEY</code> تنظیم کنید.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-700">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-text-secondary">
                ایمیل ادمین
              </label>
              <input
                type="email"
                required
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-border-subtle text-sm text-text-primary focus:outline-none focus:border-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-text-secondary">
                رمز عبور
              </label>
              <input
                type="password"
                required
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-border-subtle text-sm text-text-primary focus:outline-none focus:border-accent"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-text-primary text-canvas text-sm font-medium hover:bg-text-primary/90 transition-colors disabled:opacity-50"
            >
              {loading ? 'در حال ورود...' : 'ورود به پنل'}
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-border-subtle flex items-center justify-between text-xs text-text-muted">
          <Link to="/fa" className="inline-flex items-center gap-1.5 hover:text-text-primary transition-colors">
            <ArrowRight size={14} />
            <span>بازگشت به سایت (فارسی)</span>
          </Link>
          <Link to="/" className="hover:text-text-primary transition-colors font-mono-label">
            EN Site
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
