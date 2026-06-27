import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wrench, Sparkles, Wallet, CalendarCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';

export default function Signup() {
  const { signup } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'customer' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setSubmitting(true);
    try {
      const user = await signup(form);
      toast.success(`Welcome to FixIt, ${user.name.split(' ')[0]}!`);
      navigate(user.role === 'provider' ? '/dashboard' : '/', { replace: true });
    } catch (err) {
      setError(err.message || 'Sign up failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrap">
      <aside className="auth-aside">
        <div className="brand" style={{ color: '#fff', marginBottom: 20 }}>
          <span className="brand-mark"><Wrench size={19} /></span> FixIt
        </div>
        <h2>Home help, the easy way.</h2>
        <p>Create a free account to book verified professionals — or sign up as a pro and grow your business.</p>
        <div className="feat"><Sparkles size={20} /> Thousands of trusted local experts</div>
        <div className="feat"><Wallet size={20} /> Upfront pricing, pay after the job</div>
        <div className="feat"><CalendarCheck size={20} /> Book in under a minute</div>
      </aside>

      <div className="auth-form-side">
        <div className="auth-card">
          <h1 style={{ fontSize: '1.8rem' }}>Create your account</h1>
          <p className="muted">Already a member? <Link to="/login">Log in</Link></p>

          {error && <div className="alert alert--error">{error}</div>}

          <form onSubmit={submit}>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" className="input" value={form.name} onChange={set('name')} required />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" className="input" autoComplete="email" value={form.email} onChange={set('email')} required />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone <span className="muted">(optional)</span></label>
              <input id="phone" className="input" value={form.phone} onChange={set('phone')} placeholder="+91 …" />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" className="input" autoComplete="new-password"
                value={form.password} onChange={set('password')} required minLength={6} />
            </div>
            <div className="field">
              <label htmlFor="role">I want to</label>
              <select id="role" className="select" value={form.role} onChange={set('role')}>
                <option value="customer">Book services (Customer)</option>
                <option value="provider">Offer services (Professional)</option>
              </select>
            </div>
            <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={submitting}>
              {submitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
