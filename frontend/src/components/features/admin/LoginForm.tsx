'use client';

import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, LoaderCircle, Zap } from 'lucide-react';
import { adminApi, adminAuth } from '@/lib/api';

export default function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token } = await adminApi.login(username.trim(), password);
      adminAuth.set(token);
      onLogin();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-soft px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-[380px] rounded-[28px] bg-white p-8 shadow-[0_20px_60px_-24px_rgba(12,14,31,0.25)] ring-1 ring-line"
      >
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white">
          <Zap size={24} fill="currentColor" strokeWidth={0} />
        </div>
        <h1 className="mt-5 text-[24px] font-extrabold tracking-[-0.03em]">Admin panelga kirish</h1>
        <p className="mt-1 text-[14px] text-muted">PowerPlay do'konini boshqarish</p>

        <label htmlFor="pp-login" className="mt-7 block text-[13px] font-medium text-ink/70">
          Login
        </label>
        <input id="pp-login" className="input mt-1.5" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />

        <label htmlFor="pp-password" className="mt-4 block text-[13px] font-medium text-ink/70">
          Parol
        </label>
        <div className="relative mt-1.5">
          <input
            id="pp-password"
            className="input pr-11"
            type={show ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            autoFocus
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-muted"
            aria-label="Parolni ko'rsatish"
          >
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        {error && <p className="mt-4 rounded-xl bg-rose-50 px-3.5 py-2.5 text-[13px] font-medium text-rose-600">{error}</p>}

        <button
          disabled={loading || !password}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink text-[15px] font-semibold text-white disabled:opacity-50"
        >
          {loading && <LoaderCircle size={18} className="animate-spin" />}
          Kirish
        </button>
        <p className="mt-4 text-center text-[12px] text-muted">Login va parol backend .env faylida (ADMIN_USERNAME / ADMIN_PASSWORD)</p>
      </form>
    </div>
  );
}
