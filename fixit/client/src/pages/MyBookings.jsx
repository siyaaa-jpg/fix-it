import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarX, MapPin, Clock, Star, RefreshCw, X } from 'lucide-react';
import { bookingsApi, reviewsApi } from '../api/index.js';
import { statusLabel, statusTone, isActiveBooking, nextStatusLabel } from '../utils/bookingStatus.js';
import { formatShortDate, formatINR, initials } from '../utils/format.js';
import StatusTimeline from '../components/StatusTimeline.jsx';
import Loader from '../components/Loader.jsx';
import { useToast } from '../components/Toast.jsx';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setBookings(await bookingsApi.mine());
    } catch (err) {
      setError(err.message || 'Could not load your bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const patch = (updated) =>
    setBookings((list) => list.map((b) => (b.id === updated.id ? updated : b)));

  const advance = async (b) => {
    try {
      patch(await bookingsApi.advance(b.id));
      toast.info('Status updated.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const cancel = async (b) => {
    try {
      patch(await bookingsApi.setStatus(b.id, 'cancelled'));
      toast.info('Booking cancelled.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading your bookings…" />;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 820 }}>
      <div className="spread" style={{ marginBottom: 24 }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>My bookings</h1>
          <p className="muted" style={{ margin: 0 }}>Track your services and leave reviews.</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={15} /> Refresh</button>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {bookings.length === 0 ? (
        <div className="empty">
          <div className="empty-icon"><CalendarX size={26} /></div>
          <h3>No bookings yet</h3>
          <p>When you book a service, it’ll show up here with live status updates.</p>
          <Link to="/services" className="btn btn-primary">Browse services</Link>
        </div>
      ) : (
        bookings.map((b) => (
          <BookingItem
            key={b.id}
            booking={b}
            onAdvance={() => advance(b)}
            onCancel={() => cancel(b)}
            onReviewed={patch}
          />
        ))
      )}
    </div>
  );
}

function BookingItem({ booking: b, onAdvance, onCancel, onReviewed }) {
  const toast = useToast();
  const [showReview, setShowReview] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);
  const active = isActiveBooking(b.status);
  const nextLabel = nextStatusLabel(b.status);

  const submitReview = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await reviewsApi.create({ providerId: b.providerId, rating, comment });
      const updated = await bookingsApi.markReviewed(b.id);
      onReviewed(updated);
      toast.success('Thanks for your review!');
      setShowReview(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card booking-card">
      <div className="spread" style={{ marginBottom: 14, alignItems: 'flex-start' }}>
        <div className="row" style={{ gap: 12 }}>
          <span className="avatar">
            {b.providerAvatar ? <img src={b.providerAvatar} alt={b.providerName} /> : initials(b.providerName)}
          </span>
          <div>
            <div style={{ fontWeight: 700 }}>{b.serviceTitle}</div>
            <div className="muted" style={{ fontSize: '0.85rem' }}>
              {b.providerName} · {b.category}
            </div>
          </div>
        </div>
        <span className={`badge badge--${statusTone(b.status)}`}>{statusLabel(b.status)}</span>
      </div>

      <div className="row-wrap" style={{ gap: 14, marginBottom: 16, fontSize: '0.85rem', color: 'var(--ink-2)' }}>
        <span className="row" style={{ gap: 5 }}><Clock size={14} /> {formatShortDate(b.date)} · {b.slot}</span>
        {b.address && <span className="row" style={{ gap: 5 }}><MapPin size={14} /> {b.address.line1}, {b.address.city}</span>}
        <span className="price">{formatINR(b.price)}</span>
      </div>

      <StatusTimeline status={b.status} />

      <div className="row-wrap" style={{ gap: 10, marginTop: 18 }}>
        {active && nextLabel && (
          <button className="btn btn-ghost btn-sm" onClick={onAdvance}>
            <RefreshCw size={14} /> Simulate: {nextLabel}
          </button>
        )}
        {active && (
          <button className="btn btn-ghost btn-sm" onClick={onCancel}>
            <X size={14} /> Cancel
          </button>
        )}
        {b.status === 'completed' && !b.reviewed && !showReview && (
          <button className="btn btn-primary btn-sm" onClick={() => setShowReview(true)}>
            <Star size={14} /> Leave a review
          </button>
        )}
        {b.status === 'completed' && b.reviewed && (
          <span className="badge badge--green"><Star size={12} /> Reviewed</span>
        )}
      </div>

      {showReview && (
        <form onSubmit={submitReview} style={{ marginTop: 18, borderTop: '1px solid var(--line)', paddingTop: 18 }}>
          <div className="field">
            <label>Your rating</label>
            <div className="stars" style={{ gap: 4 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i} type="button" onClick={() => setRating(i)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--amber)' }}
                  aria-label={`${i} star`}
                >
                  <Star size={24} fill={i <= rating ? 'currentColor' : 'none'} stroke={i <= rating ? 'currentColor' : '#cbd5e1'} />
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor={`c-${b.id}`}>Comment</label>
            <textarea
              id={`c-${b.id}`} className="textarea" placeholder="How was the service?"
              value={comment} onChange={(e) => setComment(e.target.value)}
            />
          </div>
          <div className="row" style={{ gap: 10 }}>
            <button className="btn btn-primary btn-sm" type="submit" disabled={saving}>
              {saving ? 'Submitting…' : 'Submit review'}
            </button>
            <button className="btn btn-ghost btn-sm" type="button" onClick={() => setShowReview(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
