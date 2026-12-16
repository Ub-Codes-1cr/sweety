import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch, setToken } from '../api.js';

export default function RegisterScreen() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });
      setToken(data.token);
      if (data.user) {
        localStorage.setItem('sweety_user', JSON.stringify(data.user));
      }
      navigate('/today');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex items-center justify-center px-md py-xl">
      <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-xl shadow-xl border border-light-outline-variant">
        <div className="mb-lg">
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">Create your Sweety account</h1>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-xs">
            Sign up with your own details to track your daily readings.
          </p>
        </div>

        {error && (
          <p className="mb-md rounded-md bg-light-error/10 px-md py-sm text-body-sm text-light-error">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <label htmlFor="reg-name" className="font-label text-label-md text-light-on-surface">
              Full name
            </label>
            <input
              id="reg-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="min-h-2xl w-full rounded-md border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-light-primary"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="reg-email" className="font-label text-label-md text-light-on-surface">
              Email address
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="min-h-2xl w-full rounded-md border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-light-primary"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="reg-password" className="font-label text-label-md text-light-on-surface">
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="min-h-2xl w-full rounded-md border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-light-primary"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center min-h-2xl w-full px-lg py-sm mt-xs rounded-md bg-light-primary text-light-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:scale-[1.01] hover:shadow-md disabled:opacity-60"
          >
            <span className="font-label text-label-lg">
              {submitting ? 'Creating account...' : 'Create Free Account'}
            </span>
          </button>
        </form>

        <p className="mt-lg text-center font-body text-body-sm text-light-on-surface-variant">
          Already have an account?{' '}
          <Link to="/" className="font-label text-light-primary hover:underline">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
