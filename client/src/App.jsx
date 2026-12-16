import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ReadingsPage from './pages/ReadingsPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="muted">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function Header({ scrolled, pageTitle }) {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <header className={scrolled ? 'app-header scrolled' : 'app-header'}>
      <div className="header-brand">
        <strong className="header-title">{scrolled ? pageTitle : 'Sweety'}</strong>
        <nav className="header-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Readings
          </NavLink>
          <NavLink to="/reports" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Reports
          </NavLink>
        </nav>
      </div>
      <div className="header-actions">
        <span className="muted header-user">{user.name}</span>
        <button type="button" className="btn-secondary" onClick={logout}>
          Log out
        </button>
      </div>
    </header>
  );
}

function AppShell() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const sentinelRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  const pageTitle = pathname === '/reports' ? 'Reports' : 'Readings';

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [user]);

  return (
    <main className="container">
      <Header scrolled={scrolled} pageTitle={pageTitle} />
      {user && (
        <>
          <div ref={sentinelRef} className="scroll-sentinel" aria-hidden="true" />
          <h1 className={scrolled ? 'large-title collapsed' : 'large-title'}>{pageTitle}</h1>
        </>
      )}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <ReadingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <ReportsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}
