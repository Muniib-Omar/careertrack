import { useEffect, useState } from "react";
import "./App.css";

type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected";

type DatabaseStatus = ConnectionStatus | "unknown";

interface HealthResponse {
  status: "healthy" | "unhealthy";
  service: string;
  database: "connected" | "disconnected";
  timestamp: string;
  uptime: number;
}

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [status, setStatus] =
    useState<ConnectionStatus>("connecting");

  const [databaseStatus, setDatabaseStatus] =
    useState<DatabaseStatus>("connecting");

  const [health, setHealth] =
    useState<HealthResponse | null>(null);

  useEffect(() => {
    let active = true;
    let checking = false;

    async function checkConnection() {
      if (checking) return;
      checking = true;

      try {
        const response = await fetch(`${API_URL}/api/health`, {
          signal: AbortSignal.timeout(4000),
        });

        if (!response.ok && response.status !== 503) {
          throw new Error("API request failed");
        }

        const data: HealthResponse = await response.json();

        if (!active) return;

        setHealth(data);
        setStatus("connected");
        setDatabaseStatus(data.database);
      } catch {
        if (!active) return;

        setStatus("disconnected");
        setDatabaseStatus("unknown");
        setHealth(null);
      } finally {
        checking = false;
      }
    }

    void checkConnection();

    const interval = window.setInterval(
      checkConnection,
      5000
    );

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <main className="app">
      <div className="welcome-card">
        <span className="brand-label">
          YOUR CAREER. YOUR FUTURE.
        </span>

        <h1>CareerTrack</h1>

        <p className="description">
          Organize your applications, track your progress,
          and take control of your job search.
        </p>

        <div className="status-panel">
          <h2>System Status</h2>

          <div className="status-row">
            <span>Frontend</span>
            <span className="status connected">Online</span>
          </div>

          <div className="status-row">
            <span>Backend API</span>
            <span className={`status ${status}`}>
              {status}
            </span>
          </div>

          <div className="status-row">
            <span>Database</span>
            <span
              className={`status ${
                databaseStatus === "unknown"
                  ? "pending"
                  : databaseStatus
              }`}
            >
              {databaseStatus}
            </span>
          </div>

          <p className="health-message">
            {health?.status === "healthy"
              ? `Successfully connected to ${health.service} and PostgreSQL.`
              : health?.status === "unhealthy"
              ? "The API is online, but the database is unavailable."
              : status === "connecting"
              ? "Checking system health..."
              : "Unable to connect to the CareerTrack API."}
          </p>
        </div>

        <footer>CareerTrack &middot; Development Preview</footer>
      </div>
    </main>
  );
}

export default App;