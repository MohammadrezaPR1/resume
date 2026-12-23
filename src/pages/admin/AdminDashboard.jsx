import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  User,
  Briefcase,
  FolderKanban,
  Wrench,
  LogOut,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useResumeData } from '../../hooks/useResumeData';
import ProfileManager from './ProfileManager';
import ExperienceManager from './ExperienceManager';
import ProjectsManager from './ProjectsManager';
import SkillsManager from './SkillsManager';

const tabs = [
  { id: 'projects', label: 'پروژه‌ها', icon: FolderKanban },
  { id: 'skills', label: 'مهارت‌ها', icon: Wrench },
  { id: 'experience', label: 'سوابق شغلی و تحصیلی', icon: Briefcase },
  { id: 'profile', label: 'پروفایل، درباره من و تماس', icon: User },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState('projects');
  const { data, loading, refetch } = useResumeData();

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

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="w-7 h-7 border-2 border-border-strong border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-canvas font-vazir text-text-primary">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="font-semibold text-sm">پنل مدیریت رزومه</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={refetch}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border-subtle bg-surface text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">بروزرسانی</span>
            </button>
            <Link
              to="/fa"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border-subtle bg-surface text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              <ExternalLink size={13} />
              <span>مشاهده سایت</span>
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-elevated border border-border-strong text-xs text-text-primary hover:bg-border-subtle transition-colors"
            >
              <LogOut size={13} />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 matte-card p-3 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors text-right ${
                  isActive
                    ? 'bg-surface-elevated text-text-primary border border-border-strong'
                    : 'text-text-secondary hover:text-text-primary hover:bg-canvas border border-transparent'
                }`}
              >
                <Icon size={16} className={isActive ? 'text-accent' : 'text-text-muted'} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Active Manager */}
        <main className="lg:col-span-9">
          {activeTab === 'projects' && <ProjectsManager data={data} onSaved={refetch} />}
          {activeTab === 'skills' && <SkillsManager data={data} onSaved={refetch} />}
          {activeTab === 'experience' && <ExperienceManager data={data} onSaved={refetch} />}
          {activeTab === 'profile' && <ProfileManager data={data} onSaved={refetch} />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
