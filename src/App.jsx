import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';

const HomeEn = lazy(() => import('./pages/HomeEn'));
const HomeFa = lazy(() => import('./pages/HomeFa'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-canvas text-text-primary font-sans selection:bg-accent/25 selection:text-text-primary">
        <Suspense
          fallback={
            <div className="h-screen w-full bg-canvas flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 border-2 border-border-strong border-t-accent rounded-full animate-spin" />
              <p className="text-text-muted font-mono-label tracking-widest text-xs uppercase">
                Loading
              </p>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomeEn />} />
            <Route path="/fa" element={<HomeFa />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
