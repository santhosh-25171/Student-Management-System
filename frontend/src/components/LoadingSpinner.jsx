export default function LoadingSpinner({ label = 'Loading…' }) {
  return (
    <div className="panel state-message" role="status">
      <span className="spinner-border text-primary" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}
