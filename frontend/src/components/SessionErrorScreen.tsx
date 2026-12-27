
import { Logo } from "./Logo";

interface SessionErrorScreenProps {
  message: string;
  onRetry: () => void;
}

export function SessionErrorScreen({
  message,
  onRetry,
}: SessionErrorScreenProps) {
  return (
    <main className="session-error-screen">
      <section
        className="session-error-card"
        aria-labelledby="session-error-title"
      >
        <Logo size={80} />

        <h1 className="brand-wordmark">
          Career<span>Track</span>
        </h1>

        <div className="session-error-content" role="alert">
          <h2 id="session-error-title">
            Unable to connect
          </h2>

          <p>{message}</p>
        </div>

        <button
          type="button"
          className="auth-submit-button session-retry-button"
          onClick={onRetry}
        >
          Try again
        </button>

        <p className="session-error-footer">
          Your career. Your progress. One place.
        </p>
      </section>
    </main>
  );
}
