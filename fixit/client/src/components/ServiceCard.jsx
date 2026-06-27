import { Link } from 'react-router-dom';
import { Star, MapPin, BadgeCheck, Clock } from 'lucide-react';
import { getCategoryMeta } from '../utils/categories.js';
import { formatINR } from '../utils/format.js';

export function Stars({ value = 0, size = 14 }) {
  const rounded = Math.round(value);
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          fill={i <= rounded ? 'currentColor' : 'none'}
          stroke={i <= rounded ? 'currentColor' : '#cbd5e1'}
        />
      ))}
    </span>
  );
}

export default function ServiceCard({ provider }) {
  const meta = getCategoryMeta(provider.category);
  const Icon = meta.icon;

  return (
    <article className="card card-hover svc-card">
      <div className="svc-top">
        <span className="icon-chip" style={{ background: meta.bg, color: meta.fg }}>
          <Icon size={22} />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 className="svc-name">{provider.name}</h3>
          <div className="svc-meta">{provider.category}</div>
          <div className="row" style={{ gap: 5, marginTop: 4 }}>
            <Stars value={provider.rating} />
            <span style={{ fontSize: '0.82rem', color: 'var(--ink-2)' }}>
              <strong>{provider.rating}</strong> ({provider.reviewsCount})
            </span>
          </div>
        </div>
        {provider.verified && (
          <BadgeCheck size={18} color="var(--teal-600)" title="Verified pro" />
        )}
      </div>

      <div className="svc-body">
        <p className="tagline">{provider.tagline}</p>
        <div className="row-wrap" style={{ gap: 6, marginBottom: 14 }}>
          <span className="badge"><MapPin size={12} /> {provider.area}, {provider.city}</span>
          {provider.availableToday && (
            <span className="badge badge--green"><Clock size={12} /> Available today</span>
          )}
        </div>
        <div className="svc-foot">
          <span className="price">{formatINR(provider.priceFrom)} <small>onwards</small></span>
          <Link to={`/providers/${provider.id}`} className="btn btn-primary btn-sm">View profile</Link>
        </div>
      </div>
    </article>
  );
}
