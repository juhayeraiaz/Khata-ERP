import { useToasts } from '../lib/toast';

export function Toaster() {
  return (
    <div className="toaster" role="status" aria-live="polite">
      {useToasts().map(({ id, message, tone }) => (
        <p key={id} className={`toast toast--${tone}`}>
          {message}
        </p>
      ))}
    </div>
  );
}
