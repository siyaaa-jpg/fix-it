import { Check, XCircle } from 'lucide-react';
import { STATUS_FLOW, STATUS_META, statusIndex } from '../utils/bookingStatus.js';

export default function StatusTimeline({ status }) {
  if (status === 'cancelled') {
    return (
      <div className="row" style={{ color: 'var(--red)', gap: 8, fontWeight: 600 }}>
        <XCircle size={18} /> This booking was cancelled.
      </div>
    );
  }

  const currentIdx = statusIndex(status);

  return (
    <div className="timeline">
      {STATUS_FLOW.map((step, i) => {
        const done = i < currentIdx;
        const current = i === currentIdx;
        return (
          <div key={step} className={`tl-step ${done ? 'done' : ''} ${current ? 'current' : ''}`}>
            <div className="tl-bar" />
            <div className="tl-dot">
              {done ? <Check size={15} /> : <span style={{ fontSize: '0.72rem', fontWeight: 700 }}>{i + 1}</span>}
            </div>
            <span className="tl-label">{STATUS_META[step].short}</span>
          </div>
        );
      })}
    </div>
  );
}
