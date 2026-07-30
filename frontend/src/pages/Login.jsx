import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mic, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

export default function Login() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('owner@bellafiamma.com');
  const [password, setPassword] = useState('password123');
  const [formError, setFormError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 text-slate-900">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#e879f9] to-[#c026d3] text-white shadow-md shadow-fuchsia-500/30">
            <Mic className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">VOZ AI</span>
        </Link>

        <div className="rounded-3xl border border-white/60 bg-white/65 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl">
          <h1 className="text-xl font-semibold text-slate-900">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage your restaurant's voice agent.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@restaurant.com"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            {formError && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {formError}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Demo credentials are pre-filled — just hit Sign in.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don't have a restaurant account?{' '}
          <Link to="/register" className="text-accent hover:underline">
            Register your restaurant
          </Link>
        </p>
      </div>
    </div>
  );
}
