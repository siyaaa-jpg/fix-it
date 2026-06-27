import { useEffect, useState } from 'react';
import { CalendarClock, Inbox, Briefcase, MapPin, Clock, CheckCircle2, RefreshCw } from 'lucide-react';
import { providersApi, bookingsApi } from '../api/index.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { statusLabel, statusTone, isActiveBooking, nextStatusLabel } from '../utils/bookingStatus.js';
import { formatShortDate, formatINR, initials } from '../utils/format.js';
import Loader from '../components/Loader.jsx';

export default function ProviderDashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const [profile, setProfile] = useState(null);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [prof, bks] = await Promise.all([
        user?.providerId ? providersApi.get(user.providerId) : Promise.resolve({ provider: null, services: [] }),
        bookingsApi.forProvider(),
      ]);
      setProfile(prof.provider);
      setServices(prof.services || []);
      setBookings(bks);
    } catch (err) {
      setError(err.message || 'Could not load your dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const advance = async (b) => {
    try {
      const updated = await bookingsApi.advance(b.id);
      setBookings((list) => list.map((x) => (x.id === updated.id ? updated : x)));
      toast.success(`Moved to “${statusLabel(updated.status)}”.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading dashboard…" />;

  const incoming = bookings.filter((b) => isActiveBooking(b.status));
  const past = bookings.filter((b) => !isActiveBooking(b.status));
  const revenue = bookings
    .filter((b) => b.status === 'completed')
    .reduce((sum, b) => sum + (Number(b.price) || 0), 0);

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ marginBottom: 4 }}>Provider dashboard</h1>
        <p className="muted" style={{ margin: 0 }}>
          Welcome{profile ? `, ${profile.name}` : ''} — manage your services and incoming jobs.
        </p>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <div className="grid grid-4" style={{ marginBottom: 28 }}>
        <KpiCard icon={Inbox} label="Active jobs" value={incoming.length} />
        <KpiCard icon={CheckCircle2} label="Completed" value={bookings.filter((b) => b.status === 'completed').length} />
        <KpiCard icon={Briefcase} label="Services listed" value={services.length} />
        <KpiCard icon={CalendarClock} label="Earned" value={formatINR(revenue)} />
      </div>

      <div className="layout-sidebar">
        {/* Incoming bookings */}
        <section style={{ gridColumn: '1 / -1' }}>
          <div className="spread" style={{ marginBottom: 16 }}>
            <h2 style={{ margin: 0 }}>Incoming bookings</h2>
            <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={15} /> Refresh</button>
          </div>

          {incoming.length === 0 ? (
            <div className="empty card">
              <div className="empty-icon"><Inbox size={26} /></div>
              <h3>No active jobs</h3>
              <p>New bookings from customers will appear here.</p>
            </div>
          ) : (
            incoming.map((b) => {
              const nextLabel = nextStatusLabel(b.status);
              return (
                <div key={b.id} className="card booking-card">
                  <div className="spread" style={{ marginBottom: 12 }}>
                    <div className="row" style={{ gap: 12 }}>
                      <span className="avatar">{initials(b.providerName)}</span>
                      <div>
                        <div style={{ fontWeight: 700 }}>{b.serviceTitle}</div>
                        <div className="muted" style={{ fontSize: '0.85rem' }}>{b.category} · {formatINR(b.price)}</div>
                      </div>
                    </div>
                    <span className={`badge badge--${statusTone(b.status)}`}>{statusLabel(b.status)}</span>
                  </div>
                  <div className="row-wrap" style={{ gap: 14, fontSize: '0.85rem', color: 'var(--ink-2)', marginBottom: 14 }}>
                    <span className="row" style={{ gap: 5 }}><Clock size={14} /> {formatShortDate(b.date)} · {b.slot}</span>
                    {b.address && <span className="row" style={{ gap: 5 }}><MapPin size={14} /> {b.address.line1}, {b.address.city}</span>}
                  </div>
                  {nextLabel && (
                    <button className="btn btn-primary btn-sm" onClick={() => advance(b)}>
                      {b.status === 'requested' ? 'Accept booking' : `Mark: ${nextLabel}`}
                    </button>
                  )}
                </div>
              );
            })
          )}
        </section>

        {/* Services + history */}
        <section style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ marginTop: 12 }}>Your services</h2>
          {services.length === 0 ? (
            <p className="muted">No services listed yet.</p>
          ) : (
            <div className="grid grid-3">
              {services.map((s) => (
                <div key={s.id} className="card card-pad">
                  <div style={{ fontWeight: 700 }}>{s.title}</div>
                  <p className="muted" style={{ fontSize: '0.85rem', margin: '6px 0' }}>{s.description}</p>
                  <div className="spread">
                    <span className="price">{formatINR(s.price)}</span>
                    <span className="muted" style={{ fontSize: '0.8rem' }}>~{s.durationMins} mins</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {past.length > 0 && (
            <>
              <h2 style={{ marginTop: 28 }}>Past jobs</h2>
              {past.map((b) => (
                <div key={b.id} className="card booking-card">
                  <div className="spread">
                    <div>
                      <div style={{ fontWeight: 600 }}>{b.serviceTitle}</div>
                      <div className="muted" style={{ fontSize: '0.83rem' }}>{formatShortDate(b.date)} · {b.slot}</div>
                    </div>
                    <span className={`badge badge--${statusTone(b.status)}`}>{statusLabel(b.status)}</span>
                  </div>
                </div>
              ))}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function KpiCard({ icon: Icon, label, value }) {
  return (
    <div className="card card-pad">
      <span className="icon-chip" style={{ background: 'var(--teal-50)', color: 'var(--teal-600)' }}><Icon size={20} /></span>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', marginTop: 10 }}>{value}</div>
      <div className="muted" style={{ fontSize: '0.82rem' }}>{label}</div>
    </div>
  );
}
