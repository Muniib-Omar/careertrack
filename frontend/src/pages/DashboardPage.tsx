
import { useState } from "react";
import { Logo } from "../components/Logo";
import { useAuth } from "../hooks/useAuth";
import { ApiError } from "../services/auth.service";

export function DashboardPage() {
  const { user, logout } = useAuth();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    setIsLoggingOut(true);

    try {
      await logout();
    } catch (error) {
      if (error instanceof ApiError) {
        setError(error.message);
      } else {
        setError("Unable to sign out. Please try again.");
      }
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (!user) {
    return null;
  }

  const initials =
    `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();

  const memberSince = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <Logo size={40} />

          <span className="brand-wordmark">
            Career<span>Track</span>
          </span>
        </div>

        <div className="dashboard-account">
          <div className="user-avatar" aria-hidden="true">
            {initials}
          </div>

          <div className="user-details">
            <strong>
              {user.firstName} {user.lastName}
            </strong>

            <span>{user.email}</span>
          </div>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <section className="dashboard-welcome">
          <div>
            <p className="dashboard-eyebrow">
              YOUR CAREER DASHBOARD
            </p>

            <h1>Welcome back, {user.firstName}.</h1>

            <p>
              Here's an overview of your career journey.
              Stay organized and take the next step toward
              your goals.
            </p>
          </div>

          <div className="session-badge">
            Authenticated session
          </div>
        </section>

        <section
          className="dashboard-stats"
          aria-label="Career statistics"
        >
          <article className="stat-card">
            <p className="stat-label">
              Total applications
            </p>

            <strong className="stat-value">—</strong>

            <p className="stat-description">
              Track all your job applications
            </p>
          </article>

          <article className="stat-card">
            <p className="stat-label">
              Active applications
            </p>

            <strong className="stat-value">—</strong>

            <p className="stat-description">
              Monitor applications in progress
            </p>
          </article>

          <article className="stat-card">
            <p className="stat-label">
              Upcoming interviews
            </p>

            <strong className="stat-value">—</strong>

            <p className="stat-description">
              Stay prepared for your interviews
            </p>
          </article>

          <article className="stat-card">
            <p className="stat-label">
              Offers received
            </p>

            <strong className="stat-value">—</strong>

            <p className="stat-description">
              Celebrate your career milestones
            </p>
          </article>
        </section>

        <div className="dashboard-grid">
          <section className="dashboard-card">
            <h2>Recent applications</h2>

            <div className="dashboard-empty-state">
              <div
                className="empty-state-icon"
                aria-hidden="true"
              >
                <Logo size={48} />
              </div>

              <h3>Your career journey starts here</h3>

              <p>
                Job application management is coming soon.
                You'll be able to add applications, track their
                status, and organize your job search.
              </p>
            </div>
          </section>

          <section className="dashboard-card">
            <h2>Account information</h2>

            <dl className="account-information">
              <div>
                <dt>Full name</dt>

                <dd>
                  {user.firstName} {user.lastName}
                </dd>
              </div>

              <div>
                <dt>Email address</dt>

                <dd>{user.email}</dd>
              </div>

              <div>
                <dt>Member since</dt>

                <dd>{memberSince}</dd>
              </div>

              <div>
                <dt>Account status</dt>

                <dd>Active</dd>
              </div>
            </dl>
          </section>
        </div>
      </main>

      <footer className="dashboard-footer">
        <p>
          © {new Date().getFullYear()} CareerTrack.
          Your career. Your progress. One place.
        </p>
      </footer>
    </div>
  );
}
