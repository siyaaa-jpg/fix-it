import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShieldCheck, Star, CalendarCheck, Sparkles, ArrowRight, Quote } from 'lucide-react';
import { providersApi } from '../api/index.js';
import { getCategoryMeta, CATEGORY_BLURB } from '../utils/categories.js';
import ServiceCard from '../components/ServiceCard.jsx';
import Loader from '../components/Loader.jsx';

const STEPS = [
  { icon: Search, title: 'Find a pro', text: 'Browse verified professionals by category, rating and price near you.' },
  { icon: CalendarCheck, title: 'Book a slot', text: 'Pick a service, choose a convenient date and time, share your address.' },
  { icon: Sparkles, title: 'Relax', text: 'Track your booking live and rate the work once the job is done.' },
];

const TESTIMONIALS = [
  { name: 'Ritika Sharma', city: 'Bengaluru', text: 'Booked a deep clean before Diwali — the team was punctual, thorough and left the kitchen sparkling. FixIt is my go-to now.' },
  { name: 'Arnav Mehta', city: 'Mumbai', text: 'The electrician fixed a tripping board that two others gave up on. Loved being able to see his rating and reviews upfront.' },
  { name: 'Sofia D’Souza', city: 'Pune', text: 'Transparent pricing, no haggling, and live status updates. Honestly the smoothest home-service experience I’ve had.' },
];

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [cats, feat] = await Promise.all([
          providersApi.categories(),
          providersApi.featured(6),
        ]);
        if (active) {
          setCategories(cats);
          setFeatured(feat);
        }
      } catch {
        /* page still renders without these */
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const search = (e) => {
    e.preventDefault();
    navigate(`/services${q ? `?q=${encodeURIComponent(q)}` : ''}`);
  };

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Home services, sorted.</span>
            <h1>Trusted home pros, <span>booked in minutes.</span></h1>
            <p className="lede">
              Plumbers, electricians, cleaners and more — all background-verified,
              fairly priced and just a tap away. No more endless phone calls.
            </p>
            <form className="hero-search" onSubmit={search}>
              <input
                className="input"
                placeholder="What do you need help with? e.g. leaking tap"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">
                <Search size={18} /> Search
              </button>
            </form>
            <div className="hero-stats">
              <div><div className="num">15k+</div><div className="lbl">Jobs completed</div></div>
              <div><div className="num">4.8★</div><div className="lbl">Average rating</div></div>
              <div><div className="num">100%</div><div className="lbl">Verified pros</div></div>
            </div>
          </div>
          <div className="hero-art">
            <img className="photo" src="https://picsum.photos/seed/fixit-hero/720/560" alt="A home-service professional at work" />
            <div className="hero-float tl">
              <ShieldCheck size={22} color="var(--teal-600)" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Background verified</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Every professional</div>
              </div>
            </div>
            <div className="hero-float br">
              <Star size={22} color="var(--amber)" fill="var(--amber)" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Rated 4.8 / 5</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>by 20,000+ homes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">Explore</span>
          <h2>Popular service categories</h2>
          <p>Whatever your home needs, there’s a verified expert ready to help.</p>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-4">
            {categories.map((c) => {
              const meta = getCategoryMeta(c.name);
              const Icon = meta.icon;
              return (
                <Link
                  key={c.name}
                  to={`/services?category=${encodeURIComponent(c.name)}`}
                  className="card card-hover cat-card"
                >
                  <span className="icon-chip" style={{ background: meta.bg, color: meta.fg }}>
                    <Icon size={22} />
                  </span>
                  <h3>{c.name}</h3>
                  <span className="muted" style={{ fontSize: '0.86rem' }}>
                    {CATEGORY_BLURB[c.name] || 'Trusted professionals'}
                  </span>
                  <span className="cnt">{c.count} pros available</span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Help is three simple steps away</h2>
          </div>
          <div className="grid grid-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="step">
                <div className="step-num"><s.icon size={24} /></div>
                <h3>{i + 1}. {s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="section container">
        <div className="spread" style={{ marginBottom: 28 }}>
          <div>
            <span className="eyebrow">Top rated</span>
            <h2 style={{ margin: 0 }}>Featured professionals</h2>
          </div>
          <Link to="/services" className="btn btn-ghost">View all <ArrowRight size={16} /></Link>
        </div>
        {loading ? (
          <Loader />
        ) : featured.length === 0 ? (
          <div className="empty">No featured pros right now. Check back soon.</div>
        ) : (
          <div className="grid grid-3">
            {featured.map((p) => <ServiceCard key={p.id} provider={p} />)}
          </div>
        )}
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Loved by homes</span>
            <h2>What our customers say</h2>
          </div>
          <div className="grid grid-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card quote">
                <Quote size={26} color="var(--teal-500)" />
                <p style={{ marginTop: 12 }}>“{t.text}”</p>
                <div className="row" style={{ marginTop: 8 }}>
                  <span className="avatar">{t.name.split(' ').map((n) => n[0]).join('')}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t.name}</div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section container">
        <div className="card card-pad center" style={{ background: 'var(--teal-700)', color: '#fff', padding: '48px 24px' }}>
          <h2 style={{ color: '#fff' }}>Ready to get it fixed?</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', maxWidth: 460, margin: '0 auto 22px' }}>
            Join thousands of households who trust FixIt for reliable, verified home services.
          </p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <Link to="/services" className="btn btn-lg" style={{ background: '#fff', color: 'var(--teal-700)' }}>
              Browse services
            </Link>
            <Link to="/signup" className="btn btn-lg btn-dark">Become a pro</Link>
          </div>
        </div>
      </section>
    </>
  );
}
