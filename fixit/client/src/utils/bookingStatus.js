// Mirrors the backend FLOW in bookingController.js.
export const STATUS_FLOW = ['requested', 'confirmed', 'on_the_way', 'in_progress', 'completed'];

export const STATUS_META = {
  requested: { label: 'Requested', short: 'Requested', tone: 'amber' },
  confirmed: { label: 'Confirmed', short: 'Confirmed', tone: 'blue' },
  on_the_way: { label: 'On the way', short: 'On the way', tone: 'blue' },
  in_progress: { label: 'In progress', short: 'In progress', tone: 'blue' },
  completed: { label: 'Completed', short: 'Completed', tone: 'green' },
  cancelled: { label: 'Cancelled', short: 'Cancelled', tone: 'red' },
};

export const statusLabel = (status) => STATUS_META[status]?.label || status;
export const statusTone = (status) => STATUS_META[status]?.tone || 'gray';

export const statusIndex = (status) => STATUS_FLOW.indexOf(status);

export const isActiveBooking = (status) =>
  status !== 'completed' && status !== 'cancelled';

// The next action a provider can take to push a booking forward.
export const nextStatusLabel = (status) => {
  const idx = statusIndex(status);
  if (idx < 0 || idx >= STATUS_FLOW.length - 1) return null;
  return STATUS_META[STATUS_FLOW[idx + 1]].label;
};
