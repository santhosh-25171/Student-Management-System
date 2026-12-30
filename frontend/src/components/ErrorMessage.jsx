import { CircleAlert } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="panel state-message" role="alert">
      <CircleAlert className="text-danger" aria-hidden="true" />
      <p>{message}</p>
      <button type="button" className="btn btn-primary" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
