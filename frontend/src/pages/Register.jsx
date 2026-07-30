import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mic, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

export default function Register() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [form, setForm] = useState({
    name: '',
    restaurantName: '',
    email: '',
    phone: '',
    password: '',
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const [formError, setFormError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 text-slate-900">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#e879f9] to-[#c026d3] text-white shadow-md shadow-fuchsia-500/30">
            <Mic className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">VOZ AI</span>
        </Link>

        <div className="rounded-3xl border border-white/60 bg-white/65 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl">
          <h1 className="text-xl font-semibold text-slate-900">Register your restaurant</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Set up your VOZ AI voice agent in a few minutes.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">Your name</label>
              <Input value={form.name} onChange={update('name')} placeholder="Amara Torres" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">Restaurant name</label>
              <Input
                value={form.restaurantName}
                onChange={update('restaurantName')}
                placeholder="Bella Fiamma Pizzeria"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">Email</label>
              <Input
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@restaurant.com"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">Phone</label>
              <Input value={form.phone} onChange={update('phone')} placeholder="+1 (415) 555-0134" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">Password</label>
              <Input
                type="password"
                value={form.password}
                onChange={update('password')}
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
              {loading ? 'Creating account…' : 'Create account'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already registered?{' '}
          <Link to="/login" className="text-accent hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
