import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  User,
  Briefcase,
  FolderKanban,
  Wrench,
  LogOut,
  ExternalLink,
  RefreshCw,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useResumeData } from '../../hooks/useResumeData';
import { AdminToast } from './AdminUI';
import ProfileManager from './ProfileManager';
import ExperienceManager from './ExperienceManager';
import ProjectsManager from './ProjectsManager';
import SkillsManager from './SkillsManager';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [activeTab, setActiveTab] = useState('projects');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const { data, loading, refetch } = useResumeData();

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    document.title = 'پنل مدیریت رزومه';

    if (!isSupabaseConfigured || !supabase) {
      navigate('/admin/login', { replace: true });
      return;
    }

    supabase.auth.getSession().then(({ data: sessionData }) => {
      if (!sessionData.session) {
        navigate('/admin/login', { replace: true });
      } else {
        setUserEmail(sessionData.session.user?.email || '');
        setAuthChecked(true);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate('/admin/login', { replace: true });
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    navigate('/admin/login', { replace: true });
  };

  const navItems = [
    {
      id: 'projects',
      label: 'پروژه‌ها',
      subtitle: 'مدیریت پروژه‌های منتخب، تصاویر و تگ‌های فنی',
      icon: FolderKanban,
      count: data.projects?.length || 0,
    },
    {
      id: 'skills',
      label: 'مهارت‌ها',
      subtitle: 'دسته‌بندی مهارت‌ها و ابزارهای تخصصی',
      icon: Wrench,
      count: data.skillGroups?.length || 0,
    },
    {
      id: 'experience',
      label: 'سوابق شغلی و تحصیلی',
      subtitle: 'تجربیات کاری و مدارک دانشگاهی',
      icon: Briefcase,
      count: (data.experiences?.length || 0) + (data.education?.length || 0),
    },
    {
      id: 'profile',
      label: 'پروفایل و تماس',
      subtitle: 'متن‌های Hero، درباره من، حوزه‌های تخصص و راه‌های ارتباطی',
      icon: User,
      count: null,
    },
  ];

  const activeNav = navItems.find((i) => i.id === activeTab) || navItems[0];

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center gap-3">
        <div className="w-7 h-7 border-2 border-border-strong border-t-accent rounded-full animate-spin" />
        <p className="text-xs font-mono-label text-text-muted uppercase tracking-widest">
          Authenticating
        </p>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className="p-5 border-b border-border-subtle">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-text-primary text-canvas flex items-center justify-center font-mono-label text-xs font-bold">
              MB
            </div>
            <div>
              <p className="text-sm font-bold text-text-primary leading-tight">پنل مدیریت</p>
              <p className="text-[11px] text-text-muted font-mono-label">Resume CMS</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-text-muted hover:text-text-primary"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 px-2.5 py-1.5 rounded-lg bg-canvas border border-border-subtle flex items-center gap-2 text-[11px] text-text-secondary">
          <span className="w-2 h-2 rounded-full bg-sage shrink-0" />
          <span className="truncate">متصل به Supabase</span>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="p-3 flex-1 space-y-1">
        <p className="px-3 pt-1 pb-2 text-[11px] font-medium text-text-muted">بخش‌های محتوا</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileNavOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-surface-elevated text-text-primary border border-border-strong'
                  : 'text-text-secondary hover:text-text-primary hover:bg-canvas border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon size={16} className={isActive ? 'text-accent' : 'text-text-muted'} />
                <span>{item.label}</span>
              </span>
              {item.count !== null && (
                <span className="px-2 py-0.5 rounded-md bg-canvas border border-border-subtle text-[11px] font-mono-label text-text-muted">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Links & Sign Out */}
      <div className="p-4 border-t border-border-subtle space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/fa"
            target="_blank"
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-canvas border border-border-subtle text-xs text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
          >
            <ExternalLink size={12} />
            <span>سایت فارسی</span>
          </Link>
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-canvas border border-border-subtle text-xs font-mono-label text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
          >
            <ExternalLink size={12} />
            <span>EN Site</span>
          </Link>
        </div>

        <div className="pt-2 flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono-label text-text-muted truncate" dir="ltr">
            {userEmail}
          </span>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-text-secondary hover:text-red-700 hover:bg-red-500/5 transition-colors shrink-0"
          >
            <LogOut size={13} />
            <span>خروج</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div dir="rtl" className="min-h-screen bg-canvas font-vazir text-text-primary flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 bg-surface border-l border-border-subtle sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-text-primary/25 backdrop-blur-[2px]"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] h-full bg-surface border-l border-border-strong"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-canvas/90 backdrop-blur-md border-b border-border-subtle px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-surface border border-border-subtle text-text-secondary hover:text-text-primary"
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-text-primary truncate">
                {activeNav.label}
              </h1>
              <p className="hidden sm:block text-xs text-text-secondary truncate">
                {activeNav.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              refetch();
              notify('داده‌ها از دیتابیس بروزرسانی شد.');
            }}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-border-subtle text-xs font-medium text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors shrink-0"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            <span>همگام‌سازی</span>
          </button>
        </header>

        {/* Stats Strip */}
        <div className="px-5 sm:px-8 pt-6 max-w-6xl w-full mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="matte-card p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-text-muted">کل پروژه‌ها</p>
                <p className="text-xl font-bold text-text-primary font-mono-label mt-0.5">
                  {data.projects?.length || 0}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-canvas border border-border-subtle text-accent">
                <FolderKanban size={16} />
              </div>
            </div>

            <div className="matte-card p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-text-muted">دسته‌های مهارت</p>
                <p className="text-xl font-bold text-text-primary font-mono-label mt-0.5">
                  {data.skillGroups?.length || 0}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-canvas border border-border-subtle text-sage">
                <Wrench size={16} />
              </div>
            </div>

            <div className="matte-card p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-text-muted">سوابق شغلی</p>
                <p className="text-xl font-bold text-text-primary font-mono-label mt-0.5">
                  {data.experiences?.length || 0}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-canvas border border-border-subtle text-sand">
                <Briefcase size={16} />
              </div>
            </div>

            <div className="matte-card p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-text-muted">مدارک تحصیلی</p>
                <p className="text-xl font-bold text-text-primary font-mono-label mt-0.5">
                  {data.education?.length || 0}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-canvas border border-border-subtle text-text-secondary">
                <GraduationCap size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Active Manager Content */}
        <main className="px-5 sm:px-8 py-6 max-w-6xl w-full mx-auto flex-1">
          {activeTab === 'projects' && (
            <ProjectsManager data={data} onSaved={refetch} notify={notify} />
          )}
          {activeTab === 'skills' && (
            <SkillsManager data={data} onSaved={refetch} notify={notify} />
          )}
          {activeTab === 'experience' && (
            <ExperienceManager data={data} onSaved={refetch} notify={notify} />
          )}
          {activeTab === 'profile' && (
            <ProfileManager data={data} onSaved={refetch} notify={notify} />
          )}
        </main>
      </div>

      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default AdminDashboard;
