import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Check, ArrowLeft, ArrowRight, Calendar, MapPin, ClipboardCheck } from 'lucide-react';
import { servicesApi, bookingsApi } from '../api/index.js';
import { getCategoryMeta } from '../utils/categories.js';
import { formatINR, formatShortDate } from '../utils/format.js';
import { useToast } from '../components/Toast.jsx';
import Loader from '../components/Loader.jsx';

const SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'];
const STEPS = ['Service', 'Date & time', 'Address', 'Confirm'];

const today = () => new Date().toISOString().slice(0, 10);

export default function Booking() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const [date, setDate] = useState(today());
  const [slot, setSlot] = useState('');
  const [address, setAddress] = useState({ line1: '', city: '', pincode: '' });

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await servicesApi.get(serviceId);
        if (active) setData(res);
      } catch (err) {
        if (active) setError(err.message || 'Could not load this service.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [serviceId]);

  if (loading) return <Loader label="Loading service…" />;
  if (error) return <div className="container section"><div className="alert alert--error">{error}</div></div>;
  if (!data?.service) return <div className="container section empty">Service not found.</div>;

  const { service, provider } = data;
  const meta = getCategoryMeta(service.category);
  const Icon = meta.icon;

  const canNext =
    (step === 0) ||
    (step === 1 && date && slot) ||
    (step === 2 && address.line1.trim() && address.city.trim());

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = async () => {
    setSubmitting(true);
    try {
      await bookingsApi.create({ serviceId: service.id, date, slot, address });
      toast.success('Booking confirmed! Track it under My Bookings.');
      navigate('/bookings');
    } catch (err) {
      toast.error(err.message || 'Could not create the booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 860 }}>
      <h1 style={{ marginBottom: 6 }}>Book a service</h1>
      <p className="muted" style={{ marginBottom: 24 }}>Just a few steps to get help on the way.</p>

      <div className="stepper">
        {STEPS.map((label, i) => (
          <div key={label} className={`st ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            <span className="st-num">{i < step ? <Check size={14} /> : i + 1}</span>
            <span className="st-name">{label}</span>
          </div>
        ))}
      </div>

      <div className="card card-pad">
        {step === 0 && (
          <div>
            <h3 style={{ marginBottom: 16 }}>Review your service</h3>
            <div className="row" style={{ gap: 14, alignItems: 'flex-start' }}>
              <span className="icon-chip" style={{ background: meta.bg, color: meta.fg }}><Icon size={22} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{service.title}</div>
                <p className="muted" style={{ margin: '4px 0' }}>{service.description}</p>
                <div className="muted" style={{ fontSize: '0.85rem' }}>
                  with <strong>{provider.name}</strong> · {service.category} · ~{service.durationMins} mins
                </div>
              </div>
              <span className="price" style={{ fontSize: '1.3rem' }}>{formatINR(service.price)}</span>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h3 style={{ marginBottom: 16 }}><Calendar size={18} /> Pick a date & time</h3>
            <div className="field">
              <label htmlFor="date">Date</label>
              <input
                id="date" type="date" className="input" value={date}
                min={today()} onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Time slot</label>
              <div className="slot-grid">
                {SLOTS.map((s) => (
                  <button key={s} type="button" className={`slot ${slot === s ? 'active' : ''}`} onClick={() => setSlot(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ marginBottom: 16 }}><MapPin size={18} /> Service address</h3>
            <div className="field">
              <label htmlFor="line1">Address line</label>
              <input
                id="line1" className="input" placeholder="Flat / house no., building, street"
                value={address.line1} onChange={(e) => setAddress((a) => ({ ...a, line1: e.target.value }))}
              />
            </div>
            <div className="grid grid-2" style={{ gap: 14 }}>
              <div className="field">
                <label htmlFor="city">City</label>
                <input
                  id="city" className="input" placeholder="City"
                  value={address.city} onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="pincode">Pincode</label>
                <input
                  id="pincode" className="input" placeholder="560001"
                  value={address.pincode} onChange={(e) => setAddress((a) => ({ ...a, pincode: e.target.value }))}
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 style={{ marginBottom: 16 }}><ClipboardCheck size={18} /> Confirm your booking</h3>
            <div className="summary-row"><span className="k">Service</span><span className="v">{service.title}</span></div>
            <div className="summary-row"><span className="k">Professional</span><span className="v">{provider.name}</span></div>
            <div className="summary-row"><span className="k">When</span><span className="v">{formatShortDate(date)} · {slot}</span></div>
            <div className="summary-row"><span className="k">Address</span><span className="v" style={{ textAlign: 'right' }}>{address.line1}, {address.city} {address.pincode}</span></div>
            <div className="summary-row"><span className="k">Total</span><span className="v price">{formatINR(service.price)}</span></div>
            <p className="muted" style={{ fontSize: '0.82rem', marginTop: 14, marginBottom: 0 }}>
              Pay the professional after the job is done. You can track the status live.
            </p>
          </div>
        )}

        <div className="spread" style={{ marginTop: 26 }}>
          <button className="btn btn-ghost" onClick={back} disabled={step === 0}>
            <ArrowLeft size={16} /> Back
          </button>
          {step < STEPS.length - 1 ? (
            <button className="btn btn-primary" onClick={next} disabled={!canNext}>
              Continue <ArrowRight size={16} />
            </button>
          ) : (
            <button className="btn btn-primary" onClick={submit} disabled={submitting}>
              {submitting ? 'Confirming…' : 'Confirm booking'} <Check size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
