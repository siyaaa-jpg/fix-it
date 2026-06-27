import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Wrench, ShieldCheck, Star, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = await login({ email, password });
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate(user.role === 'provider' ? '/dashboard' : from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const fill = (role) => {
    setEmail(role === 'provider' ? 'provider@fixit.dev' : 'customer@fixit.dev');
    setPassword('password123');
  };

  return (
    <div className="auth-wrap">
      <aside className="auth-aside">
        <div className="brand" style={{ color: '#fff', marginBottom: 20 }}>
          <span className="brand-mark"><Wrench size={19} /></span> FixIt
        </div>
        <h2>Welcome back.</h2>
        <p>Log in to manage your bookings, track live status and rate the pros you love.</p>
        <div className="feat"><ShieldCheck size={20} /> Every professional is background verified</div>
        <div className="feat"><Star size={20} /> Real ratings from real customers</div>
        <div className="feat"><Clock size={20} /> Live status tracking on every booking</div>
      </aside>

      <div className="auth-form-side">
        <div className="auth-card">
          <h1 style={{ fontSize: '1.8rem' }}>Log in</h1>
          <p className="muted">New here? <Link to="/signup">Create an account</Link></p>

          {error && <div className="alert alert--error">{error}</div>}

          <form onSubmit={submit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" className="input" autoComplete="email"
                value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" className="input" autoComplete="current-password"
                value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={submitting}>
              {submitting ? 'Logging in…' : 'Log in'}
            </button>
          </form>

          <div className="demo-box">
            <strong>Demo accounts</strong> — password <code>password123</code>
            <div className="row-wrap" style={{ gap: 8, marginTop: 10 }}>
              <button type="button" className="chip" onClick={() => fill('customer')}>Use customer@fixit.dev</button>
              <button type="button" className="chip" onClick={() => fill('provider')}>Use provider@fixit.dev</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
