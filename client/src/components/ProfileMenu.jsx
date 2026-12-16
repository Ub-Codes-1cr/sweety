import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, getToken, setToken } from '../api.js';

export default function ProfileMenu() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sweety_user') || 'null');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!getToken()) return;
    apiFetch('/api/auth/me')
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
          localStorage.setItem('sweety_user', JSON.stringify(data.user));
        }
      })
      .catch(() => {});
  }, []);

  if (!getToken()) return null;

  const initial = (user?.name || user?.email || 'U').slice(0, 1).toUpperCase();

  function handleLogout() {
    setToken(null);
    localStorage.removeItem('sweety_user');
    navigate('/');
  }

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="User profile"
        aria-expanded={open}
        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary shadow-md font-label text-label-md hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        {initial}
      </button>

      {open && (
        <div className="mt-2 w-60 rounded-lg bg-light-surface-container-lowest p-md shadow-xl border border-light-outline-variant text-light-on-surface">
          <div className="pb-sm border-b border-light-outline-variant">
            <p className="font-label text-label-md text-light-on-surface truncate">
              {user?.name || 'Sweety User'}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              {user?.email || ''}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-sm w-full text-left px-sm py-xs rounded-md font-label text-label-md text-light-error hover:bg-light-error/10"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
