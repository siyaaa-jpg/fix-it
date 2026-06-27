import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin, BadgeCheck, Clock, Briefcase, CheckCircle2, ArrowLeft, Calendar,
} from 'lucide-react';
import { providersApi } from '../api/index.js';
import { getCategoryMeta } from '../utils/categories.js';
import { formatINR, relativeFromNow, initials } from '../utils/format.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Stars } from '../components/ServiceCard.jsx';
import Loader from '../components/Loader.jsx';

export default function ProviderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    (async () => {
      try {
        const res = await providersApi.get(id);
        if (active) setData(res);
      } catch (err) {
        if (active) setError(err.message || 'Could not load this profile.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [id]);

  if (loading) return <Loader label="Loading profile…" />;
  if (error) return <div className="container section"><div className="alert alert--error">{error}</div></div>;
  if (!data?.provider) return <div className="container section empty">Provider not found.</div>;

  const { provider, services = [], reviews = [] } = data;
  const meta = getCategoryMeta(provider.category);
  const Icon = meta.icon;

  const book = (serviceId) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/book/${serviceId}` } });
      return;
    }
    navigate(`/book/${serviceId}`);
  };

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 64 }}>
      <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 18 }}>
        <ArrowLeft size={16} /> Back
      </button>

      {/* Gallery */}
      {provider.photos?.length > 0 && (
        <div className="pd-gallery">
          <img src={provider.photos[0]} alt={`${provider.name}'s work`} />
          <div className="col">
            {provider.photos.slice(1, 3).map((p, i) => (
              <img key={i} src={p} alt={`${provider.name}'s work ${i + 2}`} />
            ))}
          </div>
        </div>
      )}

      <div className="pd-header">
        {/* Left column */}
        <div>
          <div className="card card-pad" style={{ marginBottom: 22 }}>
            <div className="row" style={{ gap: 16, alignItems: 'flex-start' }}>
              <span className="avatar avatar-lg">
                {provider.avatar ? <img src={provider.avatar} alt={provider.name} /> : initials(provider.name)}
              </span>
              <div style={{ flex: 1 }}>
                <div className="spread">
                  <h1 style={{ marginBottom: 4 }}>{provider.name}</h1>
                  <span className="icon-chip" style={{ background: meta.bg, color: meta.fg }}><Icon size={22} /></span>
                </div>
                <p style={{ margin: '0 0 10px', color: 'var(--ink-2)', fontWeight: 500 }}>{provider.tagline}</p>
                <div className="row-wrap" style={{ gap: 8 }}>
                  <span className="rating-line"><Stars value={provider.rating} /> <span className="num">{provider.rating}</span> ({provider.reviewsCount} reviews)</span>
                </div>
                <div className="row-wrap" style={{ gap: 8, marginTop: 12 }}>
                  <span className="badge badge--teal">{provider.category}</span>
                  <span className="badge"><MapPin size={12} /> {provider.area}, {provider.city}</span>
                  {provider.verified && <span className="badge badge--green"><BadgeCheck size={12} /> Verified</span>}
                  {provider.availableToday && <span className="badge badge--blue"><Clock size={12} /> Available today</span>}
                </div>
              </div>
            </div>

            <div className="grid grid-3" style={{ gap: 12, marginTop: 20 }}>
              <Stat icon={Briefcase} label="Experience" value={`${provider.experienceYears} yrs`} />
              <Stat icon={CheckCircle2} label="Jobs done" value={provider.jobsDone?.toLocaleString('en-IN')} />
              <Stat icon={Clock} label="Responds" value={provider.responseTime} />
            </div>

            {provider.badges?.length > 0 && (
              <div className="row-wrap" style={{ gap: 8, marginTop: 16 }}>
                {provider.badges.map((b) => <span key={b} className="badge badge--amber">{b}</span>)}
              </div>
            )}
          </div>

          <div className="card card-pad" style={{ marginBottom: 22 }}>
            <h3>About</h3>
            <p style={{ marginBottom: 0 }}>{provider.bio}</p>
          </div>

          {/* Services */}
          <div className="card card-pad" style={{ marginBottom: 22 }}>
            <h3 style={{ marginBottom: 16 }}>Services offered</h3>
            <div className="stack" style={{ gap: 12 }}>
              {services.length === 0 && <p className="muted">No services listed yet.</p>}
              {services.map((s) => (
                <div key={s.id} className="spread" style={{ borderBottom: '1px solid var(--line)', paddingBottom: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{s.title}</div>
                    <div className="muted" style={{ fontSize: '0.85rem' }}>{s.description}</div>
                    <div className="muted" style={{ fontSize: '0.8rem', marginTop: 2 }}>~ {s.durationMins} mins</div>
                  </div>
                  <div className="row" style={{ gap: 12 }}>
                    <span className="price">{formatINR(s.price)}</span>
                    <button className="btn btn-primary btn-sm" onClick={() => book(s.id)}>Book</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="card card-pad">
            <h3 style={{ marginBottom: 8 }}>Customer reviews ({reviews.length})</h3>
            {reviews.length === 0 ? (
              <p className="muted">No reviews yet — be the first to book and review.</p>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="review-item">
                  <span className="avatar">
                    {r.userAvatar ? <img src={r.userAvatar} alt={r.userName} /> : initials(r.userName)}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div className="spread">
                      <strong style={{ fontSize: '0.92rem' }}>{r.userName}</strong>
                      <span className="muted" style={{ fontSize: '0.8rem' }}>{relativeFromNow(r.date)}</span>
                    </div>
                    <Stars value={r.rating} size={13} />
                    <p style={{ margin: '6px 0 0', fontSize: '0.92rem' }}>{r.comment}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sticky booking card */}
        <aside>
          <div className="card card-pad sticky-book">
            <div className="muted" style={{ fontSize: '0.85rem' }}>Starting from</div>
            <div className="price" style={{ fontSize: '1.8rem', marginBottom: 4 }}>{formatINR(provider.priceFrom)}</div>
            <p className="muted" style={{ fontSize: '0.85rem' }}>Final price depends on the service you choose.</p>
            <button
              className="btn btn-primary btn-block btn-lg"
              onClick={() => services[0] && book(services[0].id)}
              disabled={services.length === 0}
            >
              <Calendar size={18} /> Book a service
            </button>
            {!isAuthenticated && (
              <p className="muted center" style={{ fontSize: '0.8rem', marginTop: 12, marginBottom: 0 }}>
                You’ll need to <Link to="/login">log in</Link> to book.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="card-pad" style={{ background: 'var(--surface-2)', borderRadius: 'var(--radius-sm)', padding: 14 }}>
      <Icon size={18} color="var(--teal-600)" />
      <div style={{ fontWeight: 700, marginTop: 6 }}>{value}</div>
      <div className="muted" style={{ fontSize: '0.78rem' }}>{label}</div>
    </div>
  );
}
