export default function EventMessage({ event }) {
  if (!event || !event.active) return null;
  return <div className="card event">{event.message}</div>;
}